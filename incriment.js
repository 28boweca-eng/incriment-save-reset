let saveIt = document.getElementById("previous")
let countIt = document.getElementById("countit")
let count = 0

function incriment() {
	count = Math.floor(Math.random() * 1000);
	countIt.textContent = count
}
function save() {
	let countStr = " " + count + " - "
	saveIt.textContent += countStr
	countIt.textContent = 0
	count = 0
}
function resetIt() {
	saveIt.textContent = null
	countIt.textContent = 0
	count = 0
}