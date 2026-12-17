const request = require("supertest");
const pool = require("../db");

jest.mock("../db");

const app = require("../server");

beforeEach(() => {
    jest.clearAllMocks();
});

describe("GET /api/properties", () => {
    test("returns properties successfully", async () => {
        const mockProperties = [
            {
                L_ListingID: "123",
                L_Address: "123 Main St",
                L_City: "San Jose",
                L_SystemPrice: 900000
            },
            {
                L_ListingID: "456",
                L_Address: "456 First St",
                L_City: "San Jose",
                L_SystemPrice: 1100000
            }
        ];

        pool.query
            .mockResolvedValueOnce([mockProperties])
            .mockResolvedValueOnce([[{ total: 2 }]]);

        const response = await request(app)
            .get("/api/properties");

        expect(response.status).toBe(200);

        expect(response.body).toEqual({
            total: 2,
            limit: 20,
            offset: 0,
            results: mockProperties
        });
    });

    test("handles pagination", async () => {
        const mockProperties = [
            {
                L_ListingID: "123",
                L_Address: "123 Main St"
            }
        ];

        pool.query
            .mockResolvedValueOnce([mockProperties])
            .mockResolvedValueOnce([[{ total: 50 }]]);

        const response = await request(app)
            .get("/api/properties?limit=10&offset=20");

        expect(response.status).toBe(200);
        expect(response.body.limit).toBe(10);
        expect(response.body.offset).toBe(20);
        expect(response.body.total).toBe(50);

        expect(pool.query).toHaveBeenNthCalledWith(
            1,
            expect.stringContaining("LIMIT ? OFFSET ?"),
            [10, 20]
        );
    });

    test("filters properties by city", async () => {
        pool.query
            .mockResolvedValueOnce([[]])
            .mockResolvedValueOnce([[{ total: 0 }]]);

        const response = await request(app)
            .get("/api/properties?city=San%20Jose");

        expect(response.status).toBe(200);

        expect(pool.query).toHaveBeenNthCalledWith(
            1,
            expect.stringContaining(
                "LOWER(TRIM(L_City)) = LOWER(TRIM(?))"
            ),
            ["San Jose", 20, 0]
        );

        expect(pool.query).toHaveBeenNthCalledWith(
            2,
            expect.stringContaining(
                "LOWER(TRIM(L_City)) = LOWER(TRIM(?))"
            ),
            ["San Jose"]
        );
    });

    test("filters properties by zipcode", async () => {
        pool.query
            .mockResolvedValueOnce([[]])
            .mockResolvedValueOnce([[{ total: 0 }]]);

        const response = await request(app)
            .get("/api/properties?zipcode=95112");

        expect(response.status).toBe(200);

        expect(pool.query).toHaveBeenNthCalledWith(
            1,
            expect.stringContaining("L_Zip = ?"),
            ["95112", 20, 0]
        );
    });

    test("filters properties by minimum price", async () => {
        pool.query
            .mockResolvedValueOnce([[]])
            .mockResolvedValueOnce([[{ total: 0 }]]);

        const response = await request(app)
            .get("/api/properties?minPrice=500000");

        expect(response.status).toBe(200);

        expect(pool.query).toHaveBeenNthCalledWith(
            1,
            expect.stringContaining("L_SystemPrice >= ?"),
            [500000, 20, 0]
        );
    });

    test("filters properties by maximum price", async () => {
        pool.query
            .mockResolvedValueOnce([[]])
            .mockResolvedValueOnce([[{ total: 0 }]]);

        const response = await request(app)
            .get("/api/properties?maxPrice=1500000");

        expect(response.status).toBe(200);

        expect(pool.query).toHaveBeenNthCalledWith(
            1,
            expect.stringContaining("L_SystemPrice <= ?"),
            [1500000, 20, 0]
        );
    });

    test("filters properties by beds", async () => {
        pool.query
            .mockResolvedValueOnce([[]])
            .mockResolvedValueOnce([[{ total: 0 }]]);

        const response = await request(app)
            .get("/api/properties?beds=3");

        expect(response.status).toBe(200);

        expect(pool.query).toHaveBeenNthCalledWith(
            1,
            expect.stringContaining("L_Keyword2 = ?"),
            [3, 20, 0]
        );
    });

    test("filters properties by baths", async () => {
        pool.query
            .mockResolvedValueOnce([[]])
            .mockResolvedValueOnce([[{ total: 0 }]]);

        const response = await request(app)
            .get("/api/properties?baths=2");

        expect(response.status).toBe(200);

        expect(pool.query).toHaveBeenNthCalledWith(
            1,
            expect.stringContaining("LM_Dec_3 = ?"),
            [2, 20, 0]
        );
    });

    test("returns 400 for invalid minimum price", async () => {
        const response = await request(app)
            .get("/api/properties?minPrice=-100");

        expect(response.status).toBe(400);

        expect(response.body).toEqual({
            error: "minPrice must be a non-negative number"
        });

        expect(pool.query).not.toHaveBeenCalled();
    });

    test("returns 400 for invalid limit", async () => {
        const response = await request(app)
            .get("/api/properties?limit=200");

        expect(response.status).toBe(400);

        expect(response.body).toEqual({
            error: "limit must be an integer between 1 and 100"
        });

        expect(pool.query).not.toHaveBeenCalled();
    });
});

describe("GET /api/properties/:id", () => {
    test("returns a property successfully", async () => {
        const mockProperty = {
            L_ListingID: "12345",
            L_Address: "123 Main St",
            L_City: "San Jose",
            L_State: "CA",
            L_SystemPrice: 950000
        };

        pool.query.mockResolvedValueOnce([
            [mockProperty]
        ]);

        const response = await request(app)
            .get("/api/properties/12345");

        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockProperty);
        expect(pool.query).toHaveBeenCalledWith(
            "SELECT * FROM rets_property WHERE L_ListingID = ?",
            ["12345"]
        );
    });

    test("returns 404 when property is not found", async () => {
        pool.query.mockResolvedValueOnce([
            []
        ]);

        const response = await request(app)
            .get("/api/properties/99999");

        expect(response.status).toBe(404);

        expect(response.body).toEqual({
            error: "Unknown Listing ID"
        });
    });

    test("returns 400 for an invalid listing ID", async () => {
        const longId = "a".repeat(256);

        const response = await request(app)
            .get(`/api/properties/${longId}`);

        expect(response.status).toBe(400);

        expect(response.body).toEqual({
            error: "Listing ID is too long"
        });

        expect(pool.query).not.toHaveBeenCalled();
    });
});

describe("GET /api/properties/:id/openhouses", () => {
    test("returns open houses successfully", async () => {
        const mockProperty = {
            L_ListingID: "12345"
        };

        const mockOpenHouses = [
            {
                id: 1,
                L_ListingID: "12345",
                OpenHouseDate: "2026-12-20",
                OH_StartTime: "13:00:00",
                OH_EndTime: "15:00:00"
            },
            {
                id: 2,
                L_ListingID: "12345",
                OpenHouseDate: "2026-12-21",
                OH_StartTime: "11:00:00",
                OH_EndTime: "13:00:00"
            }
        ];

        pool.query
            .mockResolvedValueOnce([[mockProperty]])
            .mockResolvedValueOnce([mockOpenHouses]);

        const response = await request(app)
            .get("/api/properties/12345/openhouses");

        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockOpenHouses);
        expect(pool.query).toHaveBeenNthCalledWith(
            1,
            "SELECT * FROM rets_property WHERE L_ListingID = ?",
            ["12345"]
        );
        expect(pool.query).toHaveBeenNthCalledWith(
            2,
            "SELECT * FROM rets_openhouse WHERE L_ListingID = ? ORDER BY OpenHouseDate, OH_StartTime",
            ["12345"]
        );
    });

    test("returns an empty array when property has no open houses", async () => {
        const mockProperty = {
            L_ListingID: "12345"
        };

        pool.query
            .mockResolvedValueOnce([[mockProperty]])
            .mockResolvedValueOnce([[]]);

        const response = await request(app)
            .get("/api/properties/12345/openhouses");

        expect(response.status).toBe(200);
        expect(response.body).toEqual([]);
    });

    test("returns 404 when property does not exist", async () => {
        pool.query.mockResolvedValueOnce([
            []
        ]);

        const response = await request(app)
            .get("/api/properties/99999/openhouses");

        expect(response.status).toBe(404);

        expect(response.body).toEqual({
            error: "Unknown Listing ID"
        });

        expect(pool.query).toHaveBeenCalledTimes(1);
    });
});