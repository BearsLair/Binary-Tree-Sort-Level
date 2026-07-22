class Node {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

function treeByLevels(rootNode) {
  const levelRecursion = (node, level = 0, levelOrder = []) => {
    if (node === null) {
      return;
    }

    if (levelOrder.length <= level) {
      levelOrder.push([]);
    }

    levelOrder[level].push(node.value);

    levelRecursion(node.left, level + 1, levelOrder);
    levelRecursion(node.right, level + 1, levelOrder);

    return levelOrder;
  };

  const valuesByLevel = levelRecursion(rootNode);

  let orderedArray = [];

  for (let i = 0; i < valuesByLevel.length; i++) {
    for (let k = 0; k < valuesByLevel[i].length; k++) {
      orderedArray.push(valuesByLevel[i][k]);
    }
  }

  return orderedArray;
}

const treeOne = new Node(
  2,
  new Node(8, new Node(1), new Node(3)),
  new Node(9, new Node(4), new Node(5)),
);

const treeTwo = new Node(
  1,
  new Node(8, null, new Node(3)),
  new Node(4, null, new Node(5, null, new Node(7))),
);

console.log(treeByLevels(treeOne)); // [2,8,9,1,3,4,5]
console.log(treeByLevels(treeTwo)); // [1,8,4,3,5,7]
