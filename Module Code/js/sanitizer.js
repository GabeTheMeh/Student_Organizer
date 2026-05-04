/**
 * @file sanitizer.js
 * @date 2026-03-26 to 2026-04-28
 * @author Gabriel Dillon
 * @description The helper class to help clean inputs from potential harmful threats from
 * code injections and validating inputs.
 */
'use strict';

export class Sanitizer {
   /**
    * Checks inputs for HTML or SQL patterns and strips or encodes them.
    * @param {string} inputString The given value provided by the user
    * @returns the user input striped of potential harmful code stored in it
    */
    static sanitizeInput(inputString) {
        if (typeof inputString !== 'string') return inputString;

        // Remove basic HTML tags 
        let sanitized = inputString.replace(/<\/?[^>]+(>|$)/g, "");

        // Basic SQL escaping (e.g., doubling single quotes)
        sanitized = sanitized.replace(/'/g, "''");

        // Escape characters to prevent XSS
        sanitized = sanitized.replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");

        return sanitized.trim();
    }

   /**
    * Asserts length constraints for input strings.
    * @param {string} input The given value provided by the user
    * @param {int} min The minimum number of characters the input must have
    * @param {int} max The maximum number of characters the input cannot go over
    * @returns 
    */
    static validateLength(input, min, max) {
        if (typeof input != 'string') {
            return false;
        }
        const len = input.trim().length;
        return len >= min && len <= max;
    }

    /**
     * Ensures fields fall within required non-null or non-empty parameters.
     * @param {string} input The given value provided by the user
     * @returns the boolean result of the procedure
     */
    static validateRequired(input) {
        if (input == null || input == undefined) {
            return false;
        }
        if (typeof input == 'string' && input.trim() == '') {
            return false;
        }
        return true;
    }
}