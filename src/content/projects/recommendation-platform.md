---
title: E-Commerce Recommendation Platform
short: Recommendations
kind: "Distributed data · ML systems"
highlight: "1.87M reviews on a Spark cluster, 16% lower error, ~45 ms per user on Ray Serve"
summary: A Spark recommendation pipeline over 1.87M Amazon reviews, from data cleaning to ALS collaborative filtering, PageRank re-ranking and a real-time Ray Serve API.
context: NYU course project, Big Data Application Development
start: "2026-04"
end: "2026-05"
period: Apr – May 2026
stack: [Apache Spark, Spark SQL, Spark MLlib, GraphFrames, Google Cloud Dataproc, Ray Serve, Python]
results:
  - Processed 1.87M reviews from 1.65M users on a 3-node Dataproc cluster
  - ALS tuned over 27 configurations, test RMSE 1.88 vs 2.24 for the baseline (16% lower error)
  - Ray Serve REST API at ~45 ms per user, load-tested with 10,000 simulated users
order: 6
links:
  - { label: "GitHub", href: "https://github.com/Sivabalan21/E-Commerce-Recommendation-Platform" }
---

## Problem

Build a recommendation system that works end to end: clean a large real dataset, train a model on a cluster, and serve recommendations to users in real time, instead of stopping at a model in a notebook.

## What I built

**Data pipeline.** Amazon Reviews 2023 (Appliances): 2.13M raw reviews and 94K products, profiled, cleaned (98.65% of reviews kept) and joined into 1.87M rows from 1.65M users. Every review also gets a VADER sentiment score, and Spark SQL produces 12 analytics reports on brands, categories, prices and trends. Everything runs on a 3-node Google Cloud Dataproc cluster with data in HDFS as Parquet.

**Training.** A collaborative-filtering model using alternating least squares (ALS) in Spark MLlib. ALS factorizes the sparse user–item rating matrix into user and item vectors, and Spark distributes the work across the cluster. A grid search over 27 configurations (rank, regularization, iterations) chose the final model: test RMSE 1.88 against 2.24 for the baseline, 16% lower error.

**Re-ranking.** ALS only learns from co-rating patterns. A co-purchase graph of 77,633 products and 391,037 edges, ranked with GraphFrames PageRank, adds a signal from how products are bought together. The final score blends the two: 0.7 × ALS + 0.3 × PageRank.

**Serving.** The trained factors and PageRank scores are exported and served by Ray Serve as a REST API (ALS scoring → PageRank re-ranking → API), at about 45 ms per user. A web frontend shows recommendations and runs a load test with 10,000 simulated users.
