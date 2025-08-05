import requests
from bs4 import BeautifulSoup
import sys
import time

url = sys.argv[1] if len(sys.argv) > 1 else "https://example.com"
iterations = int(sys.argv[2]) if len(sys.argv) > 2 else 1

start = time.time()

for _ in range(iterations):
    response = requests.get(url)
    soup = BeautifulSoup(response.text, "html.parser")
    h1_tags = [h1.get_text() for h1 in soup.find_all("h1")]
    h2_tags = [h2.get_text() for h2 in soup.find_all("h2")]

end = time.time()
print(f"Python finished {iterations} iterations on {url} in {end - start:.2f} seconds")
