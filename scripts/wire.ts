import hre from 'hardhat'

async function main() {
    await hre.run('lz:oapp:wire', { oappConfig: 'layerzero.config.ts' })
}

main().catch((err) => {
    console.error(err)
    process.exit(1)
})


