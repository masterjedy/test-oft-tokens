import hre from 'hardhat'
import { readFileSync } from 'fs'

function getArgs(path: string): [string, string, string, string] {
    const dep = JSON.parse(readFileSync(path, 'utf8'))
    const [name, symbol, endpoint, owner] = dep.args
    return [name, symbol, endpoint, owner]
}

async function main() {
    const network = hre.network.name
    const depPath = `deployments/${network}/QuasiUsdtOFT.json`
    const dep = JSON.parse(readFileSync(depPath, 'utf8'))
    const address: string = dep.address
    const args = getArgs(depPath)
    await hre.run('verify:verify', {
        address,
        constructorArguments: args,
        contract: 'contracts/MyOFT.sol:QuasiUsdtOFT',
    })
    console.log(`Verified ${address} on ${network}`)
}

main().catch((err) => {
    console.error(err)
    process.exit(1)
})


