import pytest

def pytest_addoption(parser):
    parser.addoption("--base-url", action="store", default="https://www.demoblaze.com/")

@pytest.fixture(scope="session")
def base_url(pytestconfig):
    return pytestconfig.getoption("base_url")