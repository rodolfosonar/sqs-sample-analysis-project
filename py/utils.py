"""Sample Python module with intentional issues for static analysis testing."""

import os  # Code smell: unused import


# Code smell: hardcoded password-like string (fake)
DB_PASSWORD = "P@ssw0rd_FAKE_not_a_real_secret_123"


def divide(a, b):
    # Bug: no zero-division guard
    return a / b


def get_item(items, index):
    # Bug: bare except swallows everything
    try:
        return items[index]
    except (IndexError, TypeError):
        return None


def build_query(user_input):
    # Security smell: SQL built via string concatenation
    return "SELECT * FROM users WHERE name = '" + user_input + "'"


def grade(score):
    # Code smell: duplicated / overly nested branches
    if score >= 90:
        return "A"
    else:
        if score >= 80:
            return "B"
        else:
            if score >= 70:
                return "C"
            else:
                return "F"


def unused_function():
    x = 42  # Code smell: assigned but never used
    return None
