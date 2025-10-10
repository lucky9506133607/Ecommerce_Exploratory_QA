import pytest, requests, sys, json
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.support.ui import WebDriverWait

print("file called")


# @pytest.fixture(scope="session")
# def driver():
#     options = Options()
#     options.add_argument("--headless")
#     driver = webdriver.Chrome(options=options)
#     yield driver
#     driver.quit()
#
# def test_homepage_title(driver, base_url):
#     driver.get(base_url)
#     assert "Example" in driver.title

# tests/test_exploratory_tool.py


print("file called")

@pytest.fixture(scope="session")
def driver():
    options = Options()
    options.add_argument("--headless=new")
    options.add_argument("--window-size=1440,900")
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    drv = webdriver.Chrome(options=options)
    yield drv
    drv.quit()

def test_homepage_title(driver, base_url):
    driver.get(base_url)
    WebDriverWait(driver, 15).until(lambda d: d.title.strip() != "")
    assert "Example" in driver.title