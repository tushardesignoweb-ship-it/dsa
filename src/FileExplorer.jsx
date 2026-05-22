// import React, { useState } from 'react';

// const FileExplorer = () => {
//     const [structure, setStructure] = useState([
//         {
//             id: 1,
//             name: 'root',
//             type: 'folder',
//             isOpen: true,
//             files: [],
//             folders: []
//         }
//     ]);
//     const [currentParent, setCurrentParent] = useState(null);
//     const [inputValue, setInputValue] = useState('');

//     const toggleFolder = (items, id) => {
//         return items.map(item => {
//             if (item.id === id) {
//                 return { ...item, isOpen: !item.isOpen };
//             }
//             if (item.folders) {
//                 return { ...item, folders: toggleFolder(item.folders, id) };
//             }
//             return item;
//         });
//     };

//     const addNewItem = (items, parentId, newItem) => {
//         return items.map(item => {
//             if (item.id === parentId) {
//                 const key = newItem.type === 'file' ? 'files' : 'folders';
//                 return {
//                     ...item,
//                     [key]: [...item[key], { ...newItem, isOpen: false }]
//                 };
//             }
//             if (item.folders) {
//                 return {
//                     ...item,
//                     folders: addNewItem(item.folders, parentId, newItem)
//                 };
//             }
//             return item;
//         });
//     };

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         if (!inputValue.trim()) return;

//         const newItem = {
//             id: Math.random(),
//             name: inputValue,
//             type: currentParent.type,
//             files: [],
//             folders: []
//         };

//         setStructure(prev => addNewItem(prev, currentParent.parentId, newItem));
//         setInputValue('');
//         setCurrentParent(null);
//     };

//     const renderStructure = (items, depth = 0) => {
//         return items.map((item) => (
//             <div key={item.id} className="ml-4">
//                 <div className="flex items-center gap-2 py-1" style={{ marginLeft: `${depth * 20}px` }}>
//                     {item.type === 'folder' && (
//                         <button
//                             onClick={() => setStructure(prev => toggleFolder(prev, item.id))}
//                             className="mr-1"
//                         >
//                             {item.isOpen ? '▼' : '▶'}
//                         </button>
//                     )}
//                     <span>{item.name}</span>
//                     {item.type === 'folder' && (
//                         <div className="flex gap-2 ml-2">
//                             <button
//                                 className="text-xs px-1 bg-gray-100 rounded"
//                                 onClick={() => setCurrentParent({ parentId: item.id, type: 'file' })}
//                             >
//                                 + File
//                             </button>
//                             <button
//                                 className="text-xs px-1 bg-gray-100 rounded"
//                                 onClick={() => setCurrentParent({ parentId: item.id, type: 'folder' })}
//                             >
//                                 + Folder
//                             </button>
//                         </div>
//                     )}
//                 </div>
                
//                 {currentParent?.parentId === item.id && (
//                     <form onSubmit={handleSubmit} style={{ marginLeft: `${(depth + 1) * 20}px` }} className="flex gap-2">
//                         <input
//                             type="text"
//                             autoFocus
//                             className="border px-2 py-1 text-sm"
//                             value={inputValue}
//                             onChange={(e) => setInputValue(e.target.value)}
//                         />
//                         <button type="submit" className="text-xs px-2 bg-blue-100 rounded">
//                             Add
//                         </button>
//                     </form>
//                 )}

//                 {item.isOpen && item.type === 'folder' && (
//                     <>
//                         {renderStructure(item.folders, depth + 1)}
//                         {renderStructure(item.files, depth + 1)}
//                     </>
//                 )}
//             </div>
//         ));
//     };

//     return (
//         <div className="p-4 max-w-3xl">
//             <div className="border rounded-lg p-4">
//                 {renderStructure(structure)}
//             </div>
//         </div>
//     );
// };

// export default FileExplorer;

import React, { useState } from "react";

const PasswordGenerator = () => {
    const [length, setLength] = useState(12);
    const [includeUppercase, setIncludeUppercase] = useState(true);
    const [includeLowercase, setIncludeLowercase] = useState(true);
    const [includeNumbers, setIncludeNumbers] = useState(true);
    const [includeSymbols, setIncludeSymbols] = useState(true);
    const [password, setPassword] = useState("");

    const generatePassword = () => {
        let charset = "";
        if (includeUppercase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        if (includeLowercase) charset += "abcdefghijklmnopqrstuvwxyz";
        if (includeNumbers) charset += "0123456789";
        if (includeSymbols) charset += "!@#$%^&*()_+[]{}|;:,.<>?/";

        if (charset === "") {
            setPassword("Select at least one option");
            return;
        }

        let generatedPassword = "";
        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * charset.length);
            generatedPassword += charset[randomIndex];
        }
        setPassword(generatedPassword);
    };

    return (
        <div style={{ padding: "20px", maxWidth: "400px", margin: "auto", textAlign: "center" }}>
            <h2>Password Generator</h2>
            <div>
                <label>Password Length: {length}</label>
                <input 
                    type="range" 
                    min="6" 
                    max="20" 
                    value={length} 
                    onChange={(e) => setLength(e.target.value)} 
                />
            </div>
            <div>
                <label>
                    <input type="checkbox" checked={includeUppercase} onChange={() => setIncludeUppercase(!includeUppercase)} /> Uppercase
                </label>
            </div>
            <div>
                <label>
                    <input type="checkbox" checked={includeLowercase} onChange={() => setIncludeLowercase(!includeLowercase)} /> Lowercase
                </label>
            </div>
            <div>
                <label>
                    <input type="checkbox" checked={includeNumbers} onChange={() => setIncludeNumbers(!includeNumbers)} /> Numbers
                </label>
            </div>
            <div>
                <label>
                    <input type="checkbox" checked={includeSymbols} onChange={() => setIncludeSymbols(!includeSymbols)} /> Symbols
                </label>
            </div>
            <button onClick={generatePassword} style={{ marginTop: "10px", padding: "5px 10px", cursor: "pointer" }}>Generate</button>
            <div>
                <h3>Generated Password:</h3>
                <input type="text" value={password} readOnly style={{ width: "100%", textAlign: "center" }} />
            </div>
        </div>
    );
};

export default PasswordGenerator;
