import hre from 'hardhat'
import { EndpointId } from '@layerzerolabs/lz-definitions'

async function main() {
    const signer = (await (hre as any).ethers.getSigners())[0]
    const to = (process.env.TO_ADDRESS as string) || signer.address
    const amount = process.env.AMOUNT || '100'
    await hre.run('lz:oft:send', {
        srcEid: EndpointId.HOLESKY_V2_TESTNET,
        dstEid: EndpointId.SEPOLIA_V2_TESTNET,
        amount,
        to,
        oappConfig: 'layerzero.config.ts',
    })
}

main().catch((err) => {
    console.error(err)
    process.exit(1)
})


