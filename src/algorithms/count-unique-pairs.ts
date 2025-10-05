/**
 * Given an array of integers nums and a target integer target,
 * how many unique pairs added between them add up exactly the target
 *
 * @param nums Array of numbers
 * @param target Target number
 * @return Amount of unique pairs
 */

const integersNums: number[] = [1, 5, 1, 5, 7, 3, 4, 2];
const targetNum: number = 6;

export function countUniquePairs(nums: number[] = integersNums, target: number = targetNum): number {
    const seen = new Set();
    const pairs = new Set();

    for (const num of nums) {
        const complement = target - num;

        if (seen.has(complement)) {
            const pair = [num, complement].sort((a, b) => a - b).join(',');
            pairs.add(pair);
        }

        seen.add(num);
    }

    return pairs.size;
}
