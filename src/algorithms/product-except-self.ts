/**
 * Given an integer array nums, return an array answer such that
 * answer[i] is equal to the **product of all the elements of nums except nums[i]`.
 *
 * @param nums Array of numbers
 * @return Products
 */

const integersNums: number[] = [1, 2, 3, 4];

export function productExceptSelf(nums: number[] = integersNums): number[] {
    const products = [];

    for (const [indexNum, num] of nums.entries()) {
        const numsExceptSelf = nums.filter((element, index) => !(element === num && index === indexNum));

        products.push(numsExceptSelf.reduce((accum, value) => accum * value));
    }

    return products;
}
