import fs from "fs";
import path from "path";

const ratingsFilePath = path.join(process.cwd(), "src/ai/lib/ratings.json");

interface RatingRecord {
  rating: number;
  count: number;
  comments: string[];
  history: Array<{
    transactionId: string;
    date: string;
    status: "COMPLETED" | "DELAYED" | "DISPUTED";
    rating: number;
  }>;
}

interface RatingsData {
  buyerRatings: Record<string, RatingRecord>;
  farmRatings: Record<string, RatingRecord>;
}

// In-memory cache fallback
let memoryCache: RatingsData = {
  buyerRatings: {
    "Apex Agro Logistics": {
      rating: 4.8,
      count: 12,
      comments: [
        "Prompt payments and excellent communication.",
        "Smooth customs handling for Dubai exports."
      ],
      history: [
        { transactionId: "TX-9901", date: "2026-03-12", status: "COMPLETED", rating: 5 },
        { transactionId: "TX-9902", date: "2026-04-18", status: "COMPLETED", rating: 4 }
      ]
    },
    "InterContinental Grains": {
      rating: 3.2,
      count: 5,
      comments: [
        "Delayed payment by 14 days on last shipment.",
        "Cargo clearance took longer than expected due to documentation issues."
      ],
      history: [
        { transactionId: "TX-9801", date: "2026-01-20", status: "DELAYED", rating: 3 },
        { transactionId: "TX-9802", date: "2026-02-15", status: "COMPLETED", rating: 4 },
        { transactionId: "TX-9803", date: "2026-05-10", status: "DISPUTED", rating: 2 }
      ]
    }
  },
  farmRatings: {
    "Green Valley Cooperatives": {
      rating: 4.7,
      count: 18,
      comments: [
        "High quality organic cardamom, met all grading specs.",
        "Reliable packaging, no shipping damage reported."
      ],
      history: [
        { transactionId: "TX-9701", date: "2026-02-10", status: "COMPLETED", rating: 5 },
        { transactionId: "TX-9702", date: "2026-03-25", status: "COMPLETED", rating: 4 }
      ]
    },
    "Harvest Gold Estates": {
      rating: 4.5,
      count: 22,
      comments: [
        "Great quality wheat, although packaging could be reinforced.",
        "Consistent delivery times."
      ],
      history: [
        { transactionId: "TX-9601", date: "2026-01-15", status: "COMPLETED", rating: 5 }
      ]
    }
  }
};

function readRatings(): RatingsData {
  try {
    if (fs.existsSync(ratingsFilePath)) {
      const content = fs.readFileSync(ratingsFilePath, "utf8");
      memoryCache = JSON.parse(content);
    }
  } catch (err) {
    console.warn("Could not read ratings from JSON file, using cache:", err);
  }
  return memoryCache;
}

function writeRatings(data: RatingsData): void {
  try {
    fs.writeFileSync(ratingsFilePath, JSON.stringify(data, null, 2), "utf8");
    memoryCache = data;
  } catch (err) {
    console.warn("Could not write ratings to JSON file, updating cache only:", err);
    memoryCache = data;
  }
}

export function getBuyerRating(buyerName: string): RatingRecord {
  const data = readRatings();
  return data.buyerRatings[buyerName] || {
    rating: 5.0,
    count: 0,
    comments: [],
    history: []
  };
}

export function getFarmRating(farmName: string): RatingRecord {
  const data = readRatings();
  return data.farmRatings[farmName] || {
    rating: 5.0,
    count: 0,
    comments: [],
    history: []
  };
}

export function saveBuyerReview(
  buyerName: string,
  newRating: number,
  comment: string,
  status: "COMPLETED" | "DELAYED" | "DISPUTED" = "COMPLETED"
): RatingRecord {
  const data = readRatings();
  const current = data.buyerRatings[buyerName] || {
    rating: 5.0,
    count: 0,
    comments: [],
    history: []
  };

  const newCount = current.count + 1;
  const newRatingScore = Number(((current.rating * current.count + newRating) / newCount).toFixed(1));
  const newComments = [...current.comments];
  if (comment) {
    newComments.unshift(comment);
  }

  const transactionId = `TX-${Math.floor(1000 + Math.random() * 9000)}`;
  const date = new Date().toISOString().split("T")[0];

  const updatedRecord: RatingRecord = {
    rating: newRatingScore,
    count: newCount,
    comments: newComments.slice(0, 10), // Keep last 10 comments
    history: [
      { transactionId, date, status, rating: newRating },
      ...current.history
    ].slice(0, 10)
  };

  data.buyerRatings[buyerName] = updatedRecord;
  writeRatings(data);

  return updatedRecord;
}

export function saveFarmReview(
  farmName: string,
  newRating: number,
  comment: string,
  status: "COMPLETED" | "DELAYED" | "DISPUTED" = "COMPLETED"
): RatingRecord {
  const data = readRatings();
  const current = data.farmRatings[farmName] || {
    rating: 5.0,
    count: 0,
    comments: [],
    history: []
  };

  const newCount = current.count + 1;
  const newRatingScore = Number(((current.rating * current.count + newRating) / newCount).toFixed(1));
  const newComments = [...current.comments];
  if (comment) {
    newComments.unshift(comment);
  }

  const transactionId = `TX-${Math.floor(1000 + Math.random() * 9000)}`;
  const date = new Date().toISOString().split("T")[0];

  const updatedRecord: RatingRecord = {
    rating: newRatingScore,
    count: newCount,
    comments: newComments.slice(0, 10),
    history: [
      { transactionId, date, status, rating: newRating },
      ...current.history
    ].slice(0, 10)
  };

  data.farmRatings[farmName] = updatedRecord;
  writeRatings(data);

  return updatedRecord;
}
