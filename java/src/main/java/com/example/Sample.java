package com.example;

/** Sample Java class with intentional issues for static analysis testing. */
public class Sample {

    // Code smell: hardcoded token-like string (fake)
    private static final String SECRET_TOKEN = "ghp_FAKE000111222333444555notarealtoken";

    // Bug: potential NullPointerException, no null check
    public int lengthOf(String s) {
        return s.length();
    }

    // Bug: comparing strings with == instead of equals
    public boolean isAdmin(String role) {
        return role == "admin";
    }

    // Code smell: empty catch block swallows exception
    public int parse(String value) {
        try {
            return Integer.parseInt(value);
        } catch (NumberFormatException e) {
            // ignored
        }
        return 0;
    }

    // Code smell: unused private method
    private void helper() {
        int unused = 10;
    }

    public static void main(String[] args) {
        Sample s = new Sample();
        System.out.println(s.isAdmin("admin"));
    }
}
