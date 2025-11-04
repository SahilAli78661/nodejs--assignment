// NodeJS Module Signature
// Merges discontinuous time ranges when the gap is less than or equal to threshold
// @param {Array} ranges - Array of [start, end] time pairs
// @param {Number} threshold - Max gap (in milliseconds) allowed between ranges
// @returns {Array} - Array of merged non-overlapping ranges

const mergeTimeRanges = (ranges, threshold) => {
  if (!ranges || ranges.length === 0) return [];


  ranges.sort((a, b) => a[0] - b[0]);

  const merged = [];
  let [start, end] = ranges[0];

  
  for (let i = 1; i < ranges.length; i++) {
    const [currStart, currEnd] = ranges[i];

    
    if (currStart <= end + threshold) {
      end = Math.max(end, currEnd);
    } else {
      merged.push([start, end]);
      [start, end] = [currStart, currEnd];
    }
  }

  
  merged.push([start, end]);

  return merged;
};

module.exports = { mergeTimeRanges };