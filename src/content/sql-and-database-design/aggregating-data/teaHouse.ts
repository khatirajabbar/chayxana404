import { teaHouse } from '../querying-data/teaHouse'

// The same tea house, with one more order: dolma took four teas. Now there are 5 orders and 11 glasses.
export const busyTeaHouse = `${teaHouse}
INSERT INTO orders VALUES (5, 2, 1, 4);`
