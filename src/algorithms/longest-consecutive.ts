/**
 * Given an unsorted array of integers nums,
 * return the length of the longest consecutive elements sequence.
 *
 * @param nums Array of numbers
 * @return Longest consecutive elements sequence
 */

const integersNums: number[] = [100, 4, 200, 1, 3, 2];

export function longestConsecutive(nums: number[] = integersNums): number {
    if (nums.length === 0) return 0;

    let consecutiveNumbers: number[][] = [];
    const numsSet = new Set(nums);

    const getConsecutiveNumbers = (num: number, counter: number, arrayNumbers: number[]): number[] => {
        let counterTrack = counter;

        if (numsSet.has(num + counterTrack)) {
            arrayNumbers.push(num + counterTrack);
            counterTrack++;

            getConsecutiveNumbers(num, counterTrack, arrayNumbers);
        }

        return [...arrayNumbers];
    };

    for (const num of numsSet) {
        const arrayNumbers: number[] = [];

        if (numsSet.has(num + 1)) {
            arrayNumbers.push(num);
            consecutiveNumbers.push(getConsecutiveNumbers(num, 1, arrayNumbers));
        }

        consecutiveNumbers.push([num]);
    }

    const longestArray = consecutiveNumbers.reduce((longest, current) => {
        return current.length > longest.length ? current : longest;
    }, []);

    return longestArray.length;
}
