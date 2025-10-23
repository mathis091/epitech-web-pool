SELECT room_number AS "Room numers", name AS "Room names"
FROM rooms
WHERE seats > 0 AND floor IS NOT 1;