export default function map(arr, fn) {
    var arrLen = arr.length;
    const res = [];
    for (let i = 0; i < arrLen; ++i) {
        res.push(fn(arr[i], i));
    }
    return res;
}
