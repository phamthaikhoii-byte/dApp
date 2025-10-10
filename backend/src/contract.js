// backend/src/contract.js
const { ethers } = require('ethers');
require('dotenv').config();

// 👇 ABI của smart contract Farm
const abi = [
  {
    "anonymous": false,
    "inputs": [
      { "indexed": true, "internalType": "uint256", "name": "farmId", "type": "uint256" },
      { "indexed": true, "internalType": "address", "name": "owner", "type": "address" },
      { "indexed": false, "internalType": "string", "name": "gpsCoordinates", "type": "string" },
      { "indexed": false, "internalType": "string", "name": "productType", "type": "string" }
    ],
    "name": "FarmRegistered",
    "type": "event"
  },
  {
    "inputs": [],
    "name": "farmCount",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "name": "farms",
    "outputs": [
      { "internalType": "address", "name": "owner", "type": "address" },
      { "internalType": "string", "name": "gpsCoordinates", "type": "string" },
      { "internalType": "string", "name": "productType", "type": "string" },
      { "internalType": "uint256", "name": "createdAt", "type": "uint256" }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{ "internalType": "uint256", "name": "_farmId", "type": "uint256" }],
    "name": "getFarm",
    "outputs": [{
      "components": [
        { "internalType": "address", "name": "owner", "type": "address" },
        { "internalType": "string", "name": "gpsCoordinates", "type": "string" },
        { "internalType": "string", "name": "productType", "type": "string" },
        { "internalType": "uint256", "name": "createdAt", "type": "uint256" }
      ],
      "internalType": "struct Farm.FarmInfo",
      "name": "",
      "type": "tuple"
    }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getFarmCount",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{ "internalType": "address", "name": "_owner", "type": "address" }],
    "name": "getFarmsByOwner",
    "outputs": [{ "internalType": "uint256[]", "name": "", "type": "uint256[]" }],
    "stateMutability": "view",
    "type": "function"
  }
];

const contractAddress = process.env.CONTRACT_ADDRESS;

// ✅ SỬA: Dùng getDefaultProvider với RPC URL
const provider = ethers.getDefaultProvider(process.env.RPC_URL);

// Nếu cần thêm headers (tùy RPC)
// const provider = new ethers.JsonRpcProvider(process.env.RPC_URL, {
//   headers: {
//     'User-Agent': 'YourApp/1.0'
//   }
// });

const contract = new ethers.Contract(contractAddress, abi, provider);

module.exports = { contract };