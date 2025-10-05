/**
 * Given an integer array nums and an integer k,
 * return the k most frequent elements.
 *
 * @param nums Array of numbers
 * @param k k most frequent elements
 * @return k elements most repeated
 */

const integersNums: number[] = [1, 1, 1, 2, 2, 3];
const amountMostFrequentElements: number = 2;

export function topKFrequent(nums: number[] = integersNums, k: number = amountMostFrequentElements): number[] {
    const frequencyMap = new Map<number, number>();

    for (const num of nums) {
        frequencyMap.set(num, (frequencyMap.get(num) || 0) + 1);
    }

    const sorted = [...frequencyMap.entries()].sort((a, b) => b[1] - a[1]);

    return sorted.slice(0, k).map(([num]) => num);
}
