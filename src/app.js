// Sample JavaScript module with intentional issues for static analysis testing.

// Code smell: hardcoded credential-like string (fake, for SonarQube secret detection demos)
const API_KEY = "sk_test_FAKE1234567890abcdefFAKEnotarealsecret";

// Bug: function uses == instead of === and has an unused parameter
function findUser(users, id, unusedFlag) {
  for (var i = 0; i < users.length; i++) {
    if (users[i].id === id) {
      return users[i];
    }
  }
  return undefined;
}

// Code smell: cognitive complexity / deeply nested conditionals
function classify(value) {
  if (value > 0) {
    if (value > 10) {
      if (value > 100) {
        if (value > 1000) {
          return "huge";
        } else {
          return "big";
        }
      } else {
        return "medium";
      }
    } else {
      return "small";
    }
  }
  return "none";
}

// Bug: always-true condition (dead code)
function isReady(state) {
  return !!(state || !state);
}

// Code smell: unused variable
function compute(a, b) {
  return a + b;
}

module.exports = { findUser, classify, isReady, compute, API_KEY };
