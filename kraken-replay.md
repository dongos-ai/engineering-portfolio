# Kraken BTC/USD Replay

This project reconstructs a Kraken spot Level 2 order book from recorded WebSocket messages. The replay viewer lets a reviewer pause, seek, and step through changes to prices and quantities. The engine preserves exact decimal values and applies each message in wire order. It checks the exchange CRC for the top ten levels on each side and waits for a verified snapshot after a gap or mismatch.

## Correctness and performance

Two independent passes over a fixed BTC/USD excerpt produced the same full trace hash across **4,853 verified frames**. An injected missing-update test detected the next checksum mismatch and verified recovery after a fresh snapshot.

Tracking touched and depth-evicted levels removed a full-book scan from the update path. The final implementation processed a median **30,342 verified updates per second** in whole-file replay. Per-update p99 was **100.2 µs** for parsing, book updates, checksum checks, and diff creation. The latency measurement excludes disk, network, inference, and rendering.

## Forecast experiment

The research pipeline compares historical frequency, logistic regression, and boosted trees on a one-second spread-widening target. It reserves later UTC dates for evaluation and discards labels that would cross gaps or recording boundaries. The real exchange-clock holdout included **91 labeled examples and zero widening events**. Forecast skill and calibration remain unestablished on real data.
