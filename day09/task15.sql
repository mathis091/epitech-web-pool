SELECT
    UPPER(substr(lastname, 1, 1)) || LOWER(substr(lastname, 2)) || '-' || UPPER(substr(firstname, 1, 1)) || LOWER(substr(firstname, 2))
    AS "Full name"
FROM profiles
ORDER BY birthdate desc;