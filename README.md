# BladeCrawl

Find knife shows, blade shows and collector meets near you. Search by ZIP, radius, state and date, on a map.

Read-only: every listing is hand-confirmed on the organizer's own page. No scraping, no accounts, no marketplace.
Data lives in `data/source/seed_shows.yaml`; add a batch with `python data/merge_seed.py batch.yaml --write`, then `python data/build_db.py`.

Deploy: `fly deploy -a bladecrawl --ha=false`.
