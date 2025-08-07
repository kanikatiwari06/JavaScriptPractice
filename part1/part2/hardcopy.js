let original=[{city:paris}];
let hardCopy=JSON.parse(JSON.stringify(original));
hardCopy[0].city="tokyo";
console.log(original);
console.log(hardCopy);

/*When we copy an object or array using assignment (=), or even methods like spread ([...]) or .slice(), we only create a shallow copy — which means the inner nested objects are still connected to the original.
To create a deep copy, we use JSON.stringify() to convert the object into a string, and then use JSON.parse() to convert that string back into a completely new object.
This breaks all references and makes the copy fully independent from the original, which is useful when the object has nested structures like arrays or objects inside.*/