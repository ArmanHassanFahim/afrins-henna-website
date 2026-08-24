import pandas as pd
print("Loading CSV FILE")
df = pd.read_csv("Raw_market_data.csv" , header=[0,1], index_col=0)
print("CSV FILE LOADED")
print(f"Total Trading Days: {len(df)}")     
print("\n First 5 rows of the data frame:")
print(df.head()     )
print("\n checking for missing values in the data frame:")
print(df.isnull().sum())