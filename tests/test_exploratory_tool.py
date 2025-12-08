import pytest, requests, sys, json
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC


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


print("file called") #for testing

@pytest.fixture(scope="session")
def driver():
    print("driver function called") #for testing
    options = Options()
    options.add_argument("--headless=new")
    options.add_argument("--window-size=1440,900")
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    drv = webdriver.Chrome(options=options)
    yield drv
    drv.quit()

#OLD CODE
"""def test_homepage_title1(driver, base_url):
    print("Verify that the home page title is correct", base_url) #for testing
    driver.get(base_url)
    WebDriverWait(driver, 15).until(lambda d: d.title.strip() != "")
    assert "Example Domain" in driver.title, f"Expected lowercase title but got '{driver.title}'"
    print("Example Domain = ", driver.title)

def test_homepage_title2(driver, base_url):
    print("Verify that title contains the expected keyword", base_url) #for testing
    driver.get(base_url)
    WebDriverWait(driver, 15).until(lambda d: d.title.strip() != "")
    assert "Example" in driver.title
    print("Verify that title contains the expected keyword = ", driver.title)

def test_homepage_title3(driver, base_url):
    print("Verify that title is not empty", base_url) #for testing
    driver.get(base_url)
    WebDriverWait(driver, 15).until(lambda d: d.title.strip() != "")
    assert "" in driver.title
    print("Example = ", driver.title)

def test_homepage_title4(driver, base_url):
    print("Verify title case sensitivity", base_url) #for testing
    driver.get(base_url)
    WebDriverWait(driver, 15).until(lambda d: d.title.strip() != "")
    assert "example domain" in driver.title
    print("Example = ", driver.title)"""


# ---------------- HOMEPAGE TEST CASES ----------------

def test_homepage_title(driver, base_url):
    print("Verify homepage title is loaded correctly")
    driver.get(base_url)
    WebDriverWait(driver, 15).until(lambda d: d.title.strip() != "")
    assert len(driver.title) > 0, "Page title is empty"
    print("TITLE =", driver.title)


def test_logo_visible(driver, base_url):
    print("Verify logo is visible on homepage")
    driver.get(base_url)
    logo = WebDriverWait(driver, 15).until(
        EC.visibility_of_element_located((By.CSS_SELECTOR, "img[alt*='logo'], img[src*='logo'], .site-logo"))
    )
    assert logo.is_displayed(), "Logo not found on homepage"


def test_main_navigation_present(driver, base_url):
    print("Verify primary navigation menu is visible")
    driver.get(base_url)
    nav_menu = WebDriverWait(driver, 15).until(
        EC.presence_of_element_located((By.CSS_SELECTOR, "nav, .site-nav, #HeaderMenu"))
    )
    assert nav_menu.is_displayed(), "Primary navigation is missing"


def test_search_bar_available(driver, base_url):
    print("Verify search bar exists on Shopify homepage")
    driver.get(base_url)
    search = driver.find_elements(By.CSS_SELECTOR, "input[type='search'], .search__input")
    assert len(search) > 0, "Search bar not present"


def test_cart_icon_available(driver, base_url):
    print("Verify cart icon is present")
    driver.get(base_url)
    cart = driver.find_elements(By.CSS_SELECTOR, "a[href*='cart'], .cart__link")
    assert len(cart) > 0, "Cart icon not available on homepage"


def test_hero_banner_visible(driver, base_url):
    print("Verify hero banner section visible")
    driver.get(base_url)
    banner = WebDriverWait(driver, 15).until(
        EC.visibility_of_element_located((By.CSS_SELECTOR, ".hero, .banner, .shopify-section"))
    )
    assert banner.is_displayed(), "Hero banner not visible"


def test_cta_button_present(driver, base_url):
    print("Verify CTA button (Shop Now / Explore) visible")
    driver.get(base_url)
    button = driver.find_elements(By.XPATH, "//a[contains(text(),'Shop') or contains(text(),'Buy') or contains(text(),'Explore')]")
    assert len(button) > 0, "CTA button not found"


def test_footer_present(driver, base_url):
    print("Verify homepage footer is visible")
    driver.get(base_url)
    footer = WebDriverWait(driver, 15).until(
        EC.presence_of_element_located((By.TAG_NAME, "footer"))
    )
    assert footer.is_displayed(), "Footer not displayed"


def test_featured_products_loaded(driver, base_url):
    print("Verify featured products section loads")
    driver.get(base_url)
    products = driver.find_elements(By.CSS_SELECTOR, ".product-grid, .grid--products, .featured-collection")
    assert len(products) > 0, "Featured products section missing"


def test_no_broken_images(driver, base_url):
    print("Verify no broken images on homepage (status check)")
    driver.get(base_url)
    images = driver.find_elements(By.TAG_NAME, "img")

    broken = []
    for img in images:
        src = img.get_attribute("src")
        if src:
            try:
                r = requests.get(src)
                if r.status_code != 200:
                    broken.append(src)
            except:
                broken.append(src)

    assert len(broken) == 0, f"Broken images found: {broken}"


def test_all_links_working(driver, base_url):
    print("Verify homepage links are not broken")
    driver.get(base_url)
    links = driver.find_elements(By.TAG_NAME, "a")

    broken_links = []
    for ln in links:
        href = ln.get_attribute("href")
        if href and "javascript" not in href:
            try:
                res = requests.get(href)
                if res.status_code >= 400:
                    broken_links.append(href)
            except:
                broken_links.append(href)

    assert len(broken_links) == 0, f"Broken links found: {broken_links}"