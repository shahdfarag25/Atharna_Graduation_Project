import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from db import SessionLocal, Museum, Rating

def load_dataframes():
    db = SessionLocal()

    museums = db.query(Museum).all()
    ratings = db.query(Rating).all()

    places_df = pd.DataFrame([{
        "place_id": m.id,
        "name": m.name,
        "type": m.type,
        "location": m.location,
        "description": m.info or ""
    } for m in museums])

    ratings_df = pd.DataFrame([{
        "user_id": r.userId,
        "place_id": r.placeId,
        "rating": r.rating
    } for r in ratings])

    db.close()
    return places_df, ratings_df

def build_similarity_matrix(places_df):
    places_df.dropna(subset=["name", "description"], inplace=True)
    places_df["description"] = places_df["description"].fillna("")

    vectorizer = TfidfVectorizer(max_df=0.8, min_df=1)
    tfidf_matrix = vectorizer.fit_transform(places_df["description"])
    cosine_sim = cosine_similarity(tfidf_matrix, tfidf_matrix)
    return cosine_sim

def content_based(place_id, places_df, cosine_sim, top_n=5):
    try:
        idx = places_df[places_df['place_id'] == place_id].index[0]
    except IndexError:
        return []
    sim_scores = list(enumerate(cosine_sim[idx]))
    sim_scores = sorted(sim_scores, key=lambda x: x[1], reverse=True)[1:top_n+1]
    indices = [i[0] for i in sim_scores]
    return places_df.iloc[indices].to_dict(orient="records")

def hybrid_recommend(user_id, top_n=5, rating_threshold=3.0):
    places_df, ratings_df = load_dataframes()
    cosine_sim = build_similarity_matrix(places_df)

    user_rated = ratings_df[ratings_df['user_id'] == user_id]

    if user_rated.empty:
        return places_df.sample(n=top_n).to_dict(orient="records")

  
    rated_place_ids = set(user_rated["place_id"].values)

    user_ratings_merged = user_rated.merge(places_df, on="place_id", how="left")
    avg_ratings_by_type = user_ratings_merged.groupby("type")["rating"].mean()


    preferred_types = avg_ratings_by_type[avg_ratings_by_type >= rating_threshold].index.tolist()

    if not preferred_types:
        all_types = places_df["type"].unique()
        rated_types = user_ratings_merged["type"].unique()
        new_types = list(set(all_types) - set(rated_types))
        if new_types:
            preferred_types = new_types
        else:
            preferred_types = [places_df["type"].mode().iloc[0]]


    filtered_places = places_df[places_df["type"].isin(preferred_types)].reset_index(drop=True)


    sim_matrix = build_similarity_matrix(filtered_places)

    top_places = user_rated.sort_values('rating', ascending=False)['place_id'].tolist()

    recommended = []
    seen = set()

    for pid in top_places:
        if pid not in filtered_places["place_id"].values:
            continue
        recs = content_based(pid, filtered_places, sim_matrix, top_n=5)
        for rec in recs:
            if rec["place_id"] not in seen and rec["place_id"] not in rated_place_ids:
                recommended.append(rec)
                seen.add(rec["place_id"])
            if len(recommended) >= top_n:
                break
        if len(recommended) >= top_n:
            break

    
    if len(recommended) < top_n:
        extra = filtered_places[~filtered_places["place_id"].isin(seen.union(rated_place_ids))]
        extra = extra.sample(n=min(top_n - len(recommended), len(extra)))
        recommended.extend(extra.to_dict(orient="records"))

    return recommended[:top_n]
