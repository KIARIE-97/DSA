//fifo
//enqueue, dequeue, isFull, isEmpty, getFront, getRear

/**
 * [1]: i = 0
 * [1,2 ] i = 1
 * [1,2, ?] i = 2
 * n = arr[i]
 */
 let Queue = {
     count: 0,
     queue: [] 
}

const queue = []
console.log('starting');
console.log(queue.length)

// function enqueue(values) {

//  queue.push(values)
// console.log(queue)
// }
function enqueue (value) {
    if (Queue.count == 0) {
        Queue.queue[0] = value
        Queue.count++
        return;
    }
    
    Queue.queue[Queue.count] = value
    Queue.count++
    console.log(Queue.queue);
}


function dequeue() {
    if (Queue.count === 0) {
        console.log('queue is empty fill up to dequeue')
        return;
    }
    const removed = Queue.queue[0]
    //move the elements to the left 
for(let i=0; i < Queue.count -1 ; i++) {
    Queue.queue[i] = Queue.queue[i+1]
}
//since we are yet to save remove the empty space
Queue.queue[Queue.count -1] = undefined
    Queue.count--
    console.log(Queue.queue);
    // let output = [];
	// 	for (let i = 0; i < Queue.count; i++) {
	// 		output.enqueue(Queue.queue[i]);
	// 	}
	// 	console.log(output);
    return removed;
}
// function dequeue() {
// 	if (Queue.count === 0) {
// 		console.log("queue is empty fill up to dequeue");
// 		return;
// 	}
// 	// Optionally store the value to be dequeued
// 	const removed = Queue.queue[0];
// 	// Shift all elements to the left
// 	for (let i = 0; i < Queue.count - 1; i++) {
// 		Queue.queue[i] = Queue.queue[i + 1];
// 	}
// 	// Remove the last duplicate and decrement count
// 	Queue.queue[Queue.count - 1] = undefined;
// 	Queue.count--;
// 	console.log(Queue.queue);
// 	return removed; // Optional: return the removed value
// }

function isFull() {
    if ( Queue.count > 0) {
        console.log('queue is full with this values\n', Queue.queue)
    }
    return;
}

 function isEmpty() {
    if (Queue.count != 0) {
console.log('queue not empty');
    }
    return;
}

function getFront() {
   return Queue.queue[0]
}

function getRear() {
    const rear = Queue.queue[Queue.count -1]
    return rear;
}

enqueue(0);
enqueue(4);
enqueue(6);
dequeue();
getFront();
getRear();
console.log('final queue', Queue.queue.length);
isEmpty();
isFull();
