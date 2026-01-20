// bubbleSort.js

const arr = [2,1,8,4,0,7,9,5,10]

const bubbleSort = (array)=> {
	// if the current value n is greater than the next
	// value n+1 swap
	for (let j = 0; j < array.length; j++ ) {
		for (let i=0; i <array.length-1;i++){
		let currentValue = arr[i]
		if (arr[i] > arr[i+1]){
			arr[i] = arr[i+1]
			arr[i+1] = currentValue
 		}
	}
	}
	return array
}

console.log(bubbleSort(arr))