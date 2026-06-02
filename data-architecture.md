---
title: AI Shopping Copilot - Architecture Review
description: Architecture review for an AI-powered fashion discovery and shopping assistant.
---

# Vision

> Help users discover what matches their vibe, where to buy it, and how to get there.

Future user experience:

```text
User:
I want this style.

Upload image
       ↓
AI understands vibe
       ↓
Find matching stores
       ↓
Find promotions
       ↓
Generate shopping route
```

Instead of searching:

```text
best streetwear stores in saigon
```

Users can simply say:

```text
I want to dress like this.
```

---

# High-Level Architecture

```text
                        ┌─────────────────┐
                        │ User Interface  │
                        └────────┬────────┘
                                 │
                                 ▼

                   ┌─────────────────────────┐
                   │ Recommendation Service  │
                   └───────────┬─────────────┘
                               │
        ┌──────────────────────┼──────────────────────┐
        ▼                      ▼                      ▼

┌────────────────┐  ┌────────────────┐  ┌────────────────┐
│ Metadata Store │  │ Vector Search  │  │ Promotion Data │
│ PostgreSQL     │  │ pgvector       │  │ Shopee/Aff.    │
└────────────────┘  └────────────────┘  └────────────────┘

                               ▲
                               │

                   ┌─────────────────────────┐
                   │ Batch Processing Layer  │
                   └───────────┬─────────────┘
                               │

               ┌───────────────┴───────────────┐
               ▼                               ▼

      ┌─────────────────┐             ┌─────────────────┐
      │ GPT-4o Vision   │             │ Embedding Model │
      │ Vibe Extraction │             │ Similarity      │
      └─────────────────┘             └─────────────────┘

               ▲
               │

      ┌─────────────────┐
      │ Image Storage   │
      │ S3              │
      └─────────────────┘

               ▲
               │

      ┌─────────────────┐
      │ Data Crawlers   │
      │ Shops/Instagram │
      └─────────────────┘
```

---

# System Components

## 1. Data Ingestion Layer

### Responsibilities

Collect clothing data from:

- Brand websites
- Boutique catalogs
- Instagram stores
- Shopee stores
- Local fashion marketplaces

### Output

```json
{
  "image_id": "img_001",
  "image_url": "s3://fashion/img001.jpg",
  "store_name": "Local Streetwear",
  "source": "instagram"
}
```

### Design Considerations

#### Pros

- Cheap to scale
- Easy to add new sources
- Decoupled from analysis pipeline

#### Cons

- Website changes break crawlers
- Instagram restrictions
- Duplicate products

### Future Improvements

- Visual deduplication
- Store normalization
- Incremental crawling

---

# 2. Object Storage

## S3 Bucket

Stores:

- Original images
- Thumbnails
- Metadata snapshots

Structure:

```text
fashion-images/

├── originals/
├── thumbnails/
└── metadata/
```

### Why S3?

#### Pros

- Cheap
- Durable
- Easy integration

#### Cons

- Additional retrieval latency

---

# 3. AI Vision Pipeline

## GPT-4o-mini Vision

Primary purpose:

Convert images into structured fashion metadata.

### Input

```text
Clothing Image
```

### Output

```json
{
  "vibe": "minimalist streetwear",
  "aesthetic": [
    "clean",
    "modern",
    "urban"
  ],
  "garments": [
    "oversized hoodie",
    "cargo pants"
  ],
  "primary_colors": [
    "black",
    "gray"
  ],
  "season": [
    "fall",
    "winter"
  ]
}
```

---

## Why GPT-4o-mini?

### Advantages

- Strong visual reasoning
- No custom model training
- Fast iteration
- Handles aesthetics well
- Supports structured JSON

### Disadvantages

- API cost
- Prompt management
- Non-deterministic outputs

---

# 4. Metadata Normalization

Raw model outputs can vary significantly.

Examples:

```text
Minimalist Streetwear
Streetwear Minimalism
Modern Urban Casual
```

Normalized into:

```json
{
  "vibes": [
    "minimalist",
    "streetwear"
  ]
}
```

### Controlled Taxonomy

```text
minimalist
streetwear
techwear
old-money
quiet-luxury
preppy
athleisure
cottagecore
y2k
grunge
vintage
```

---

# 5. Embedding Generation

Convert structured descriptions into vectors.

Example text:

```text
minimalist streetwear
black hoodie
urban casual
```

Generate embedding:

```text
1536-dimensional vector
```

Stored in:

```text
pgvector
```

Used for:

- Similar outfit search
- Style discovery
- Personalized recommendations

---

# 6. Recommendation Engine

## User Flow

```text
Upload Outfit
      │
      ▼
Extract Vibe
      │
      ▼
Generate Embedding
      │
      ▼
Vector Search
      │
      ▼
Recommend Stores
```

### Example Query

```text
Find similar outfits
```

Returns:

```json
{
  "stores": [
    "Store A",
    "Store B",
    "Store C"
  ]
}
```

---

# 7. Geographic Discovery

## Maps Integration

Potential integrations:

- Google Maps
- OpenStreetMap

### Example

User says:

```text
I want minimalist streetwear.
```

System returns:

```text
Store A
Store B
Store C
```

Then generates:

```text
Shopping Route

1. Store A
2. Store B
3. Coffee Break
4. Store C
```

---

# Database Design

## Clothing Analysis

```sql
CREATE TABLE clothing_analysis (
    image_id TEXT PRIMARY KEY,
    vibe TEXT,
    aesthetic JSONB,
    garments JSONB,
    colors JSONB,
    materials JSONB,
    season JSONB,
    confidence FLOAT,
    created_at TIMESTAMP
);
```

---

## Store Catalog

```sql
CREATE TABLE stores (
    id UUID PRIMARY KEY,
    name TEXT,
    address TEXT,
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    instagram_url TEXT,
    website TEXT
);
```

---

## Embeddings

```sql
CREATE TABLE clothing_embeddings (
    image_id TEXT PRIMARY KEY,
    embedding VECTOR(1536)
);
```

---

# Future Roadmap

## Phase 1

### AI Fashion Search

Features:

- Upload image
- Detect vibe
- Recommend similar outfits

---

## Phase 2

### Store Discovery

Features:

- Nearby stores
- Instagram integration
- Shopping district exploration

---

## Phase 3

### Shopping Copilot

Features:

- Budget planning
- Route optimization
- Promotion aggregation
- Personalized recommendations

---

## Phase 4

### Body Fit Intelligence

User profile:

```json
{
  "height": 165,
  "weight": 58,
  "fit_preference": "relaxed"
}
```

Recommendations become:

```text
Not just style matches

Style + fit matches
```

---

# Alternative Architecture

Instead of GPT-only:

```text
            CLIP
              │
              ▼

     Style Classification

              │
              ▼

         GPT-4o-mini

              │
              ▼

      Explanation Layer
```

### Advantages

- Lower cost
- Faster inference
- Better scalability

### Disadvantages

- More ML infrastructure
- More maintenance
- Harder to evolve taxonomy

---

# Key Product Insight

This is not a fashion application.

This is a discovery application.

Most users are not asking:

```text
What's trending?
```

They're asking:

```text
What should I wear?

Where can I buy it?

How do I get there?
```

The long-term opportunity is becoming an AI-powered shopping companion that understands personal style, local fashion ecosystems, store locations, promotions, and body fit—all through natural language and images.


Example response
```json
{
  "vibe": "minimalist streetwear",
  "aesthetic": [
    "clean",
    "modern",
    "urban"
  ],
  "garments": [
    "oversized hoodie",
    "cargo pants",
    "sneakers"
  ],
  "primary_colors": [
    "black",
    "gray"
  ],
  "secondary_colors": [
    "white"
  ],
  "pattern": "solid",
  "materials": [
    "cotton",
    "polyester"
  ],
  "occasion": [
    "casual",
    "daily wear"
  ],
  "season": [
    "fall",
    "winter"
  ],
  "gender_presentation": "unisex",
  "confidence": 0.92
}
```