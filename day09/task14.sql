SELECT title as "Title of the longest movie"
FROM movies
ORDER BY LENGTH(title) desc
LIMIT 1;