/**
 * Represents a developer with a first name and last name.
 */
export class Developer {
    #firstName
    #lastName

    /**
     * Creates a new Developer instance.
     * @param {string}firstName
     * @param {string}lastName
     */
    constructor(firstName, lastName) {
        this.#firstName = firstName?.trim() || "";
        this.#lastName = lastName?.trim() || "";
    }

    /**
     * Gets the las name of the developer.
     * @returns {string} The last name.
     */
    get firstName() {
        return this.#firstName;
    }

    get lastName() {
        return this.#lastName;
    }

    /**
     * Gets the full name of the developer.
     * If either first or last name is missing, returns 'Unknown'.
     * @returns {string} The full name or 'Unknown'.
     */

    get fullName() {
        return this.#firstName && this.#lastName
        ? `${this.#firstName} ${this.#lastName}`
            : 'Unknown';
    }
}