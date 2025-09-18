function Node (value) {
this.value = value
this.left = null
this.right = null
}

const root = new Node(1)
root.left = new Node(3);
root.right = new Node(4);

console.log(root, root.left, root.right);
//breadth first we use a queue