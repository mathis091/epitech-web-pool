UPDATE movies
SET producer_id = (
    SELECT producers.id
    FROM producers
    LEFT JOIN movies ON producers.id = movies.producer_id
    WHERE producers.name LIKE '%film'
    GROUP BY producers.id
    ORDER BY COUNT(movies.id) ASC
    LIMIT 1
)

WHERE producer_id IS NULL;