import yfinance as yf
print("Fetching market data...")
data = yf.download("AAPL, MSFT, GOOGL, AMZN, TSLA" , period = "1y")
data.to_csv("Raw_market_data.csv")
print("Market data fetched and saved to Raw_market_data.csv")