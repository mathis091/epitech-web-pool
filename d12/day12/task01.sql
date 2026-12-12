SELECT COUNT(*) AS 'Number of members',
ROUND(AVG((strftime('%Y', 'now') - strftime('%Y', profiles.birthdate)) - (strftime('%m-%d', 'now') < strftime('%m-%d', profiles.birthdate)))) AS 'Average age'
FROM profiles