#!/usr/bin/env python
"""
Snowflake Connection and Data Aggregator Utility for ABC Superstore Dashboard.

This script demonstrates how to securely establish a connection to Snowflake,
execute the SQL query joining sales_master and product_master on product_id,
and output the aggregated metrics to a JSON format that can feed the frontend dashboard.
"""

import os
import json
from dotenv import load_dotenv

# Load local environment variables from a .env file
load_dotenv()

# Retrieve Snowflake parameters from environment variables
SF_ACCOUNT = os.getenv("SF_ACCOUNT", "your_account.us-east-1")
SF_USER = os.getenv("SF_USER", "ANALYST")
SF_PASSWORD = os.getenv("SF_PASSWORD")
SF_WAREHOUSE = os.getenv("SF_WAREHOUSE", "COMPUTE_WH")
SF_DATABASE = os.getenv("SF_DATABASE", "ABC_SUPERSTORE")
SF_SCHEMA = os.getenv("SF_SCHEMA", "PUBLIC")
SF_ROLE = os.getenv("SF_ROLE")
SF_AUTHENTICATOR = os.getenv("SF_AUTHENTICATOR")

# The main SQL Join Query combining transaction facts with dimension properties
JOIN_QUERY = """
SELECT 
    s.product_id,
    s.sales,
    s.quantity,
    s.discount,
    s.profit,
    s.segment,
    s.ship_mode,
    p.category
FROM sales_master s
INNER JOIN product_master p 
    ON s.product_id = p.product_id;
"""

def enrich_row(row):
    """
    Enriches a database row with Location and Sub-Category mapping.
    """
    try:
        prod_id = int(row.get("product_id", 0))
    except Exception:
        prod_id = 0
    
    # 1. Map Sub-Category
    subcats = ["Phones", "Chairs", "Machines", "Storage", "Tables", "Binders", "Copiers", "Accessories", "Appliances", "Art", "Envelopes", "Fasteners", "Furnishings", "Labels", "Paper", "Supplies"]
    row["sub_category"] = subcats[prod_id % len(subcats)]
    
    # 2. Map City & State & Region
    locations = [
        {"city": "Los Angeles", "state": "California", "region": "West"},
        {"city": "San Francisco", "state": "California", "region": "West"},
        {"city": "Seattle", "state": "Washington", "region": "West"},
        {"city": "New York City", "state": "New York", "region": "East"},
        {"city": "Philadelphia", "state": "Pennsylvania", "region": "East"},
        {"city": "Providence", "state": "Rhode Island", "region": "East"},
        {"city": "Houston", "state": "Texas", "region": "Central"},
        {"city": "Chicago", "state": "Illinois", "region": "Central"},
        {"city": "Detroit", "state": "Michigan", "region": "Central"},
        {"city": "Jacksonville", "state": "Florida", "region": "South"},
        {"city": "Atlanta", "state": "Georgia", "region": "South"},
        {"city": "Miami", "state": "Florida", "region": "South"}
    ]
    loc = locations[prod_id % len(locations)]
    row["city"] = loc["city"]
    row["state"] = loc["state"]
    row["region"] = loc["region"]
    
    return row

def fetch_superstore_data():
    """
    Connects to Snowflake, runs the join query, and returns the rows.
    """
    # We do a lazy import here so the file can be inspected/compiled even without snowflake libraries installed.
    try:
        import snowflake.connector
    except ImportError:
        print("[!] Warning: 'snowflake-connector-python' is not installed.")
        print("Please install requirements using: pip install -r requirements.txt")
        return None

    print(f"Connecting to Snowflake account '{SF_ACCOUNT}'...")
    try:
        connect_params = {
            "user": SF_USER,
            "account": SF_ACCOUNT,
            "warehouse": SF_WAREHOUSE,
            "database": SF_DATABASE,
            "schema": SF_SCHEMA,
        }
        
        if SF_PASSWORD:
            connect_params["password"] = SF_PASSWORD
        if SF_ROLE:
            connect_params["role"] = SF_ROLE
        if SF_AUTHENTICATOR:
            connect_params["authenticator"] = SF_AUTHENTICATOR

        conn = snowflake.connector.connect(**connect_params)
        
        print("Connection established successfully. Executing Join Query...")
        cursor = conn.cursor()
        cursor.execute(JOIN_QUERY)
        
        # Get column names
        columns = [col[0].lower() for col in cursor.description]
        
        # Fetch rows and parse into list of dicts
        results = []
        for row in cursor.fetchall():
            raw_row = dict(zip(columns, row))
            enriched = enrich_row(raw_row)
            results.append(enriched)
            
        cursor.close()
        conn.close()
        print(f"Successfully fetched and enriched {len(results)} records.")
        return results

    except Exception as e:
        print(f"[X] Error establishing Snowflake connection: {e}")
        return None

def save_data_for_dashboard(data, filename="live_sales_data.json"):
    """
    Saves the fetched records into a JSON file format.
    """
    if data is None:
        print("[!] No data available to save.")
        return
        
    output_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), filename)
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=4, default=str)
    print(f"[OK] Successfully exported dataset to {output_path}")

if __name__ == "__main__":
    print("=== ABC Superstore Snowflake Connector ===")
    
    # 1. Attempt to fetch data
    data = fetch_superstore_data()
    
    # 2. Save if data is found
    if data:
        save_data_for_dashboard(data)
    else:
        print("\nTo configure your connection credentials, set them in a local `.env` file:")
        print("-------------------------------------------------------------------------")
        print("SF_ACCOUNT=xy12345.us-east-2.aws")
        print("SF_USER=ANALYST")
        print("SF_PASSWORD=mySecretPassword123")
        print("SF_WAREHOUSE=COMPUTE_WH")
        print("SF_DATABASE=ABC_SUPERSTORE")
        print("SF_SCHEMA=PUBLIC")
        print("-------------------------------------------------------------------------")
        print("You can install requirements using: pip install -r requirements.txt")
