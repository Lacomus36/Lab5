const express = require('express');
const nedb = require("nedb-promises");

const PORT = 3000;

// Create the database
const app = express();
const db = nedb.create({
	filename: 'db.json',
	autoload: true
});

app.use(express.json());
app.use(express.static('public'));

app.post("/insert", async (req, res) => {
	try{
	const doc = req.body;

	if(!doc || typeof doc !== "object") {
	return res.status(400).json({ error: "Invalid JSON document"});
	}
	const newDoc = await db.insert(doc);

	res.json({
	message: "Document inserted successfully",
	document: newDoc
	});
}
	catch (err) {
	res.status(500).json({ error: err.message });
	}
});

//Search Function
app.post("/search", async (req, res) => {
	try{
	const query = req.body;
	
	if (!query || typeof query !== "object") {
	return res.status(400).json({ error: "Invalid JSON query" });
	}
	
	const results = await db.find(query);

	res.json({
	message: `${results.length} document(s) found`,
	results
	});
}
	catch (err) {
	res.status(500).json({ error: err.message });
	}
});

app.listen(PORT, () => {
	console.log(`Server running at http://localhost:${PORT}`);
});
