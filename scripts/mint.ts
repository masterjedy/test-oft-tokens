import hre from 'hardhat'

async function main() {
    const { amount = '1000000', to } = (hre.args as any) || {}
    const signer = (await hre.ethers.getSigners())[0]
    const dep = await hre.deployments.get('QuasiUsdtOFT')
    const oft = await hre.ethers.getContractAt('QuasiUsdtOFT', dep.address, signer)
    const decimals = await oft.decimals()
    const amt = hre.ethers.utils.parseUnits(amount, decimals)
    const recipient = to ?? signer.address
    const tx = await oft.mint(recipient, amt)
    const r = await tx.wait()
    console.log(`Minted ${amount} to ${recipient} on ${hre.network.name}: ${r.transactionHash}`)
}

main().catch((err) => {
    console.error(err)
    process.exit(1)
})


