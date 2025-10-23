SELECT room_number, name
FROM rooms
WHERE seats > 0 AND floor IS NOT 1;