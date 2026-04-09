function checkDivisibility(n) {
	const divisibleBy3 = n % 3 === 0;
	const divisibleBy7 = n % 7 === 0;

	return {
		divisibleBy3,
		divisibleBy7,
		divisibleByBoth: divisibleBy3 && divisibleBy7,
	};
}
console.log(checkDivisibility(30));

function countOddNumbers(n,m) {
	let count = 0;

	for (let i = n + 1; i < m; i++) {
		if (i % 2 !== 0) {
			count++;
		}
	}

	return count;
}

console.log(countOddNumbers(3, 10));
function sumOddNumbers(n,m) {
     let sum = 0;
     for(let i = n + 1; i < m; i++)
     {
        if (i % 2 !==0){
            sum=sum+i;
        }
     }
     return sum;

}
console.log(sumOddNumbers(1,6))

function checkPrimeOrComposite(n) {
	if (n <= 1) {
		return "neither prime nor composite";
	}

	for (let i = 2; i * i <= n; i++) {
		if (n % i === 0) {
			return "composite";
		}
	}

	return "prime";
}

console.log(checkPrimeOrComposite(13));
console.log(checkPrimeOrComposite(12));

function sumEvenNumbersInArray(arr) {
	let sum = 0;

	for (let i = 0; i < arr.length; i++) {
		if (arr[i] % 2 === 0) {
			sum += arr[i];
		}
	}

	return sum;
}

console.log(sumEvenNumbersInArray([1, 2, 3, 4, 5, 6]));

function sumOfSquaresOfEvenNumbers(arr) {
	let sum = 0;

	for (let i = 0; i < arr.length; i++) {
		if (arr[i] % 2 === 0) {
			sum += arr[i] * arr[i];
		}
	}

	return sum;
}

console.log(sumOfSquaresOfEvenNumbers([1, 2, 3, 4, 5, 6]));
