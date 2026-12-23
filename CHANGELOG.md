# Changelog

## [1.46.0](https://github.com/knocklabs/knock-node/compare/v1.45.0...v1.46.0) (2026-12-23)


### Features

* **PLA-4443:** support grants version 2 and new user token grants ([#177](https://github.com/knocklabs/knock-node/issues/177)) ([fd6578c](https://github.com/knocklabs/knock-node/commit/fd6578ca2076f8c49d2cbd994409382e5ab94b3f))

## [1.45.0](https://github.com/knocklabs/knock-node/compare/v1.44.0...v1.45.0) (2026-12-18)


### Features

* Bulk set preferences now accepts a persistence strategy, merge or replace (v0.1.1872) ([13cd9e6](https://github.com/knocklabs/knock-node/commit/13cd9e6fe23977e6eb56840b089ae14f15daf4e9))

## [1.44.0](https://github.com/knocklabs/knock-node/compare/v1.43.0...v1.44.0) (2026-12-15)


### Features

* Trigger workflow calls accept an optional idempotency-key header (v0.1.1868) ([1fadd8c](https://github.com/knocklabs/knock-node/commit/1fadd8c8b02a5a01189336773f89e4e990724cbe))

## [1.43.0](https://github.com/knocklabs/knock-node/compare/v1.42.0...v1.43.0) (2026-12-08)


### Features

* update api spec to v0.1.1867 ([9a5eaac](https://github.com/knocklabs/knock-node/commit/9a5eaac425c980923ce39a2d4f2f19bf86237e1a))

## [1.42.0](https://github.com/knocklabs/knock-node/compare/v1.41.1...v1.42.0) (2026-12-04)


### Features

* Add cursor paging and page size when listing audience members (v0.1.1862) ([c02656a](https://github.com/knocklabs/knock-node/commit/c02656aec37dd76cfe97b12cbf448b4ddedd6781))
* Filter and read workflow recipient runs with the new exited status (v0.1.1835) ([0581601](https://github.com/knocklabs/knock-node/commit/058160174bb9e72cdf3fa4d482ca819d006b8bc5))


### Bug Fixes

* List members response page info reshaped, breaking existing parsers (v0.1.1864) ([64d4258](https://github.com/knocklabs/knock-node/commit/64d425825b2e2f78c0680057f50b7bd0c4a681a4))

## [1.41.1](https://github.com/knocklabs/knock-node/compare/v1.41.0...v1.41.1) (2026-11-09)


### Chores

* **KNO-16604:** moves CI and the local pin to Node 26 ([#3](https://github.com/knocklabs/knock-node/issues/3)) ([cd02272](https://github.com/knocklabs/knock-node/commit/cd022727369e62be1a4abad4a475be327aa64892))

## [1.41.0](https://github.com/knocklabs/knock-node/compare/v1.40.0...v1.41.0) (2026-10-20)


### Features

* List users can now be sorted with the optional order parameter (v0.1.1783) ([10719a5](https://github.com/knocklabs/knock-node/commit/10719a5a02958a28782ee39d51a0569caed0dacc))

## [1.40.0](https://github.com/knocklabs/knock-node/compare/v1.39.0...v1.40.0) (2026-10-19)


### Features

* List users can now be sorted with the new order parameter (v0.1.1781) ([b94cd3a](https://github.com/knocklabs/knock-node/commit/b94cd3a152b1c4c70b8650414dddb8ddd043bb6c))


### Bug Fixes

* Messages now report branch path, and listUsers no longer accepts the order parameter (v0.1.1782) ([59afa40](https://github.com/knocklabs/knock-node/commit/59afa40a1d8508f35fbdfeb0dcd1aeae371f3904))

## [1.39.0](https://github.com/knocklabs/knock-node/compare/v1.38.0...v1.39.0) (2026-10-13)


### Features

* update api spec to v0.1.1760 ([3530f1b](https://github.com/knocklabs/knock-node/commit/3530f1b9e60dc4164b86ed50ea332048d6c6a3d9))

## [1.38.0](https://github.com/knocklabs/knock-node/compare/v1.37.0...v1.38.0) (2026-10-13)


### Features

* update api spec to v0.1.1759 ([bb67586](https://github.com/knocklabs/knock-node/commit/bb6758671b0aeb829300612bd91ed3bf39855aaf))

## [1.37.0](https://github.com/knocklabs/knock-node/compare/v1.36.0...v1.37.0) (2026-10-12)


### Features

* update api spec to v0.1.1757 ([1f95360](https://github.com/knocklabs/knock-node/commit/1f953600cbc8465e4969dfe9446b8d928c65e6d4))

## [1.36.0](https://github.com/knocklabs/knock-node/compare/v1.35.0...v1.36.0) (2026-09-17)


### Features

* update api spec to v0.1.1694 ([ec2b2f1](https://github.com/knocklabs/knock-node/commit/ec2b2f1ceed406ff30e343d8c02a7b890bcfa734))
* update api spec to v0.1.1696 ([cfee2be](https://github.com/knocklabs/knock-node/commit/cfee2be79d35c7c1d100e9ab81890c944b4f8f0c))
* update api spec to v0.1.1697 ([585bb1d](https://github.com/knocklabs/knock-node/commit/585bb1dfcfdaf9c5f4cc35b4131bc9f4d744e426))
* update api spec to v0.1.1698 ([d1882cf](https://github.com/knocklabs/knock-node/commit/d1882cf81014409d59ebb20ff7576e76d8513292))
* update api spec to v0.1.1699 ([1e83a3e](https://github.com/knocklabs/knock-node/commit/1e83a3e9a6695f127637801c26063877017f93a0))
* update api spec to v0.1.1707 ([2b35926](https://github.com/knocklabs/knock-node/commit/2b35926be86c66e26538516793f5f0f887270d0a))
* update api spec to v0.1.1712 ([ba18a68](https://github.com/knocklabs/knock-node/commit/ba18a68c49fe2881e9af3ab33b2a3d15ca1d6934))

## [1.35.0](https://github.com/knocklabs/knock-node/compare/v1.34.0...v1.35.0) (2026-09-03)


### Features

* **stlc:** refresh API stainless config with stlc autoconfig ([a312794](https://github.com/knocklabs/knock-node/commit/a3127943daf258ea82c089807c83d47b733c0f21))
* update api spec to v0.1.1599 ([3ca6cfe](https://github.com/knocklabs/knock-node/commit/3ca6cfe76ccbdee39182b1bff54448c812b1c1f0))
* update api spec to v0.1.1605 ([1bd49ee](https://github.com/knocklabs/knock-node/commit/1bd49eeefd4a673d70d6067e728a62f9cfd10bc7))
* update api spec to v0.1.1607 ([d7ff60d](https://github.com/knocklabs/knock-node/commit/d7ff60dbf3ef51d647b63c337ce3ecdea50a69a4))
* update api spec to v0.1.1608 ([edd99ba](https://github.com/knocklabs/knock-node/commit/edd99ba5bb0ebd822315f462480280f57c10452c))
* update api spec to v0.1.1609 ([b17fe34](https://github.com/knocklabs/knock-node/commit/b17fe34ed21cee2a3694447559b348e3143056fe))
* update api spec to v0.1.1610 ([8438256](https://github.com/knocklabs/knock-node/commit/8438256827e987543f062a07a03bb504f83d6744))
* update api spec to v0.1.1611 ([14d8c76](https://github.com/knocklabs/knock-node/commit/14d8c76e7ebe48a958513d8ed91f0175ea370072))
* update api spec to v0.1.1614 ([061d0d9](https://github.com/knocklabs/knock-node/commit/061d0d9c7e22c444fc2a2090ab6de8b74a8a9921))
* update api spec to v0.1.1616 ([2ae6ae2](https://github.com/knocklabs/knock-node/commit/2ae6ae269c56d03ae013e333c6d0ba9dc620d4ee))
* update api spec to v0.1.1617 ([f96e6d8](https://github.com/knocklabs/knock-node/commit/f96e6d8ae29ce666ef00a4c208239fae7e18db5f))
* update api spec to v0.1.1618 ([ac05b95](https://github.com/knocklabs/knock-node/commit/ac05b953d813a270afb7bb55c35efd89ec364ca8))
* update api spec to v0.1.1624 ([eacdaa5](https://github.com/knocklabs/knock-node/commit/eacdaa5a8aa8e7c66f5bee6ab9a28d638f7a1c7a))
* update api spec to v0.1.1627 ([9ad6eb4](https://github.com/knocklabs/knock-node/commit/9ad6eb4d5f8e28443fd98c3823d1e9441c8ce0ce))
* update api spec to v0.1.1629 ([0f94a63](https://github.com/knocklabs/knock-node/commit/0f94a63c0ea267e0079aa9bf277baf31dbf8adb6))
* update api spec to v0.1.1630 ([0f09f71](https://github.com/knocklabs/knock-node/commit/0f09f71ce9e5128ae5ea3c9cb16845180e691614))
* update api spec to v0.1.1631 ([8c50f7f](https://github.com/knocklabs/knock-node/commit/8c50f7faf86679ce17e6c7bdda626893cfc09f09))
* update api spec to v0.1.1632 ([78c7cde](https://github.com/knocklabs/knock-node/commit/78c7cde3711d57d342e621dad6a86d65171f9c2b))
* update api spec to v0.1.1636 ([0d1ab2a](https://github.com/knocklabs/knock-node/commit/0d1ab2a08e996f9444c71d3633583870dabed533))
* update api spec to v0.1.1640 ([f647e32](https://github.com/knocklabs/knock-node/commit/f647e32c886b6dfa937a36d9a3d989de42c08ea5))
* update api spec to v0.1.1641 ([c9b26ed](https://github.com/knocklabs/knock-node/commit/c9b26ed1479a4f60de78f0948eec6a13e6ffbca5))
* update api spec to v0.1.1642 ([878e751](https://github.com/knocklabs/knock-node/commit/878e7511668d5a0842fa3dd62fd2af29765ea0b4))
* update api spec to v0.1.1644 ([0622b11](https://github.com/knocklabs/knock-node/commit/0622b11611abc6cdf4ac1f1786bd765cfb0f81e1))
* update api spec to v0.1.1649 ([e23612d](https://github.com/knocklabs/knock-node/commit/e23612d13221e8c495b7fc3c7d6ec417f6d5b79c))
* update api spec to v0.1.1651 ([ac857ed](https://github.com/knocklabs/knock-node/commit/ac857ed280a26a3deca9d2ba720313f47673565b))
* update api spec to v0.1.1661 ([4c98a42](https://github.com/knocklabs/knock-node/commit/4c98a42e460b647ce320dd00d676d9678a7f29a3))
* update api spec to v0.1.1662 ([1ca4938](https://github.com/knocklabs/knock-node/commit/1ca49382c258ccd5b6011af068ff57a728206ac8))
* update api spec to v0.1.1664 ([73e9142](https://github.com/knocklabs/knock-node/commit/73e91422d1d3630b337f2acf6f07ecf79899282e))
* update api spec to v0.1.1667 ([12b078b](https://github.com/knocklabs/knock-node/commit/12b078b793f0c3197ce6d86c984e0a6f2f8e08b2))
* update api spec to v0.1.1683 ([8ddb8c9](https://github.com/knocklabs/knock-node/commit/8ddb8c9ed6755130f128488e430ecd4a10e755bf))
* update api spec to v0.1.1686 ([0c4f4bc](https://github.com/knocklabs/knock-node/commit/0c4f4bc5c9e678e622169c84011e91079291a119))
* update api spec to v0.1.1687 ([641c28a](https://github.com/knocklabs/knock-node/commit/641c28a27b00282156441e87ed07d66d2f34ab40))


### Chores

* forward SDK_WRITE_TOKEN to the back-sync workflow ([2fac0ed](https://github.com/knocklabs/knock-node/commit/2fac0edfb8efe5b537078049199f0891a7e8334b))

## [1.34.0](https://github.com/knocklabs/knock-node/compare/v1.33.0...v1.34.0) (2026-07-16)


### Features

* set publish release settings ([3e7e186](https://github.com/knocklabs/knock-node/commit/3e7e186d20bc8a0f1db334c356e19051b6dfd31c))
* set up stlc automation workflows/actions ([4c7a639](https://github.com/knocklabs/knock-node/commit/4c7a63939bfafb356642bad26cea02d4a18226cd))
* update api spec to v0.1.1592 ([3e7d8f5](https://github.com/knocklabs/knock-node/commit/3e7d8f5d8524e69dc093fe576bc45113e7bb2f35))
* update api spec to v0.1.1593 ([0a3d4b9](https://github.com/knocklabs/knock-node/commit/0a3d4b991401240ab02df886b20b9c774a34f6fe))
* update api spec to v0.1.1594 ([c1941f2](https://github.com/knocklabs/knock-node/commit/c1941f2576c78dccf15637ea5d010f2fb5e9fff8))


### Chores

* trivial test changes ([78c48a2](https://github.com/knocklabs/knock-node/commit/78c48a262635b55c1f568166f9c4b24d1dfc9999))

## 1.33.0 (2026-07-14)

Full Changelog: [v1.32.0...v1.33.0](https://github.com/knocklabs/knock-node/compare/v1.32.0...v1.33.0)

### Features

* **api:** api update ([9930098](https://github.com/knocklabs/knock-node/commit/9930098d8850b85e6e0b1a9b85bcf004c23b4f42))
* **api:** api update ([cc6b0c7](https://github.com/knocklabs/knock-node/commit/cc6b0c7a3604d799c3355a4890db9b76bd111ee8))
* **api:** api update ([01f9a3b](https://github.com/knocklabs/knock-node/commit/01f9a3b556c7a24c60774e4e89cab076546b9dce))
* **api:** api update ([4d74cae](https://github.com/knocklabs/knock-node/commit/4d74cae44dafe51c6a729b8505bbfd30b1402349))
* **api:** api update ([6279969](https://github.com/knocklabs/knock-node/commit/6279969990c40d428c2f01d0c23ce001d3914670))
* **api:** api update ([0ec2158](https://github.com/knocklabs/knock-node/commit/0ec2158971a8259023cc572351a8dd9a89e6ebe8))
* **api:** api update ([53016a7](https://github.com/knocklabs/knock-node/commit/53016a7a92147cfd0512f61a030e28e0800f3374))
* **api:** api update ([0b4d6dc](https://github.com/knocklabs/knock-node/commit/0b4d6dc5a9823ec1a6072d7bbfbdd9237c540825))
* **api:** api update ([5e3c663](https://github.com/knocklabs/knock-node/commit/5e3c66359bbd3aca172cf8f5b5e5c212d8b9bf1f))
* **api:** api update ([e0fb1b2](https://github.com/knocklabs/knock-node/commit/e0fb1b29cdddbdd6fad5af41d6d95c6a8b0a4f58))
* **api:** api update ([a0141bb](https://github.com/knocklabs/knock-node/commit/a0141bb8c26ea1e3d36706ac4a64275ef688b3bc))
* **api:** api update ([ecf1738](https://github.com/knocklabs/knock-node/commit/ecf1738b0a2223bcb329bc71388ad90921a91495))
* **api:** api update ([9139e1f](https://github.com/knocklabs/knock-node/commit/9139e1fa90b64e30ad96a66f7253c0c9d3f78e04))
* **api:** api update ([1c4f5c1](https://github.com/knocklabs/knock-node/commit/1c4f5c1493b0cb3f8200d0c9a7b0407b6eee2121))
* **api:** api update ([44f5cec](https://github.com/knocklabs/knock-node/commit/44f5ceca59be323ca7493b66539d5b270de340a4))
* **api:** api update ([3ac3ae4](https://github.com/knocklabs/knock-node/commit/3ac3ae41aa362b502fbdb8465d498190a811bd01))
* **api:** api update ([b770ff5](https://github.com/knocklabs/knock-node/commit/b770ff588005a4bcf5a8d50014d67e1bf10b2aeb))
* **api:** api update ([f4b08ad](https://github.com/knocklabs/knock-node/commit/f4b08ade0a8489b450a8361ca279beb25b6c6fc1))
* **api:** api update ([cf9199a](https://github.com/knocklabs/knock-node/commit/cf9199a4d146f46a01c3e2a0ea09bc8ceb9448b9))
* **api:** api update ([3ba1fd1](https://github.com/knocklabs/knock-node/commit/3ba1fd1351ffda08ea743ec2147d94a446b48c7a))
* **api:** api update ([252d36f](https://github.com/knocklabs/knock-node/commit/252d36f8af39e4d3af139ef1f22d9235303df53a))
* **api:** api update ([c924729](https://github.com/knocklabs/knock-node/commit/c924729cf00fd76836b4cb93cbaf9dbada7d6038))
* **api:** api update ([df35e78](https://github.com/knocklabs/knock-node/commit/df35e78b6c8436a001557da2d36e54a3860561d7))
* **api:** api update ([8384093](https://github.com/knocklabs/knock-node/commit/83840936b56f511bae179e5b00a7e0c183174062))
* **api:** api update ([12acc58](https://github.com/knocklabs/knock-node/commit/12acc58287a641f86f6e8572b644a3dd8148f25a))
* **api:** api update ([85828c5](https://github.com/knocklabs/knock-node/commit/85828c5e215e709b7522be4624c6f9573023bccf))
* **api:** api update ([e3af55d](https://github.com/knocklabs/knock-node/commit/e3af55d8a066aefe90883258d64722f5edff721a))
* **api:** api update ([9ad0ad5](https://github.com/knocklabs/knock-node/commit/9ad0ad5c67c43fcc69c25455c08fc41c60109787))
* **api:** api update ([b429ae4](https://github.com/knocklabs/knock-node/commit/b429ae4689c38c39614cdf19340eee589c0e96c4))
* **api:** api update ([912eb7f](https://github.com/knocklabs/knock-node/commit/912eb7f90a37ebd89e3f36dde7741772e3cd7c59))
* **api:** api update ([4a18222](https://github.com/knocklabs/knock-node/commit/4a182221ba0a459b87a872b666b711713792dd6c))
* **api:** api update ([66c90a1](https://github.com/knocklabs/knock-node/commit/66c90a1098aef206190231d2a15785305f740ae4))
* **api:** api update ([a746710](https://github.com/knocklabs/knock-node/commit/a7467104f8370f81ca8c9edffea5ab10492a3595))
* **api:** api update ([69287b1](https://github.com/knocklabs/knock-node/commit/69287b122ba7818a377e11ca2dd113189d9ac8b3))
* **api:** api update ([0caebc4](https://github.com/knocklabs/knock-node/commit/0caebc45c79545f2391089ce45d77f70807f9f8f))
* **api:** api update ([9dbfff2](https://github.com/knocklabs/knock-node/commit/9dbfff222da87c9398415efcf3c0387dc112f35d))
* **api:** api update ([54c0d88](https://github.com/knocklabs/knock-node/commit/54c0d88e8238333ff5145177a722894baa3ee186))
* support setting headers via env ([7d3bbe3](https://github.com/knocklabs/knock-node/commit/7d3bbe3c0c9894cb09999d15ffb666cc80b14b40))


### Bug Fixes

* **ci:** bump @arethetypeswrong/cli to ^0.18.0 and run CI workflows on Node 24 ([1d2db24](https://github.com/knocklabs/knock-node/commit/1d2db24a0f0b27c073f917d72745730b11eae680))
* **client:** send content-type header for requests with an omitted optional body ([42896eb](https://github.com/knocklabs/knock-node/commit/42896eb1824ac5a33c7f2f74ae225d6d8136d33f))
* **kno-9922:** move custom query serialization to src/lib so it survives regeneration ([#157](https://github.com/knocklabs/knock-node/issues/157)) ([979fb8a](https://github.com/knocklabs/knock-node/commit/979fb8acc503f7109be40adf093eab4927e324b6))
* **typescript:** upgrade tsc-multi so that it works with Node 26 ([e6721f6](https://github.com/knocklabs/knock-node/commit/e6721f60dfff01cf4b48bcde766c2e14231087fb))


### Chores

* **format:** run eslint and prettier separately ([66820eb](https://github.com/knocklabs/knock-node/commit/66820ebe3d0cea8834f619f3d5f282148c684be5))
* **formatter:** run prettier and eslint separately ([be1705d](https://github.com/knocklabs/knock-node/commit/be1705de2b8fd2b5bd804db1ab45dd4e40848e00))
* **formatter:** run prettier and eslint separately ([b7c31a0](https://github.com/knocklabs/knock-node/commit/b7c31a0e215b2f582b656b58685a93c6f15a126d))
* **formatter:** run prettier and eslint separately ([7e8c674](https://github.com/knocklabs/knock-node/commit/7e8c674ac85271151bc3657fc39d53b34130bcc9))
* **formatter:** run prettier and eslint separately ([7294364](https://github.com/knocklabs/knock-node/commit/72943647a0cfcbc9bf33de876c0f1668ec9b0f20))
* **formatter:** run prettier and eslint separately ([ec2ce1a](https://github.com/knocklabs/knock-node/commit/ec2ce1a53fe1b5b08ef6aedce33d3d80de4b27a4))
* **formatter:** run prettier and eslint separately ([a4a2c96](https://github.com/knocklabs/knock-node/commit/a4a2c9668233333a46fd75dbc2f4f82af2492df5))
* **internal:** codegen related update ([7e9bfa7](https://github.com/knocklabs/knock-node/commit/7e9bfa78914f618ee526b135eac0b046ecc65411))
* redact api-key headers in debug logs ([799fa6c](https://github.com/knocklabs/knock-node/commit/799fa6c196b0552f03bfba11fa32f78e2082e57d))
* **tests:** remove redundant File import ([ec9e7ae](https://github.com/knocklabs/knock-node/commit/ec9e7aeb0b94cddb94dd04a5ca838c05f5badd53))

## 1.32.0 (2026-04-22)

Full Changelog: [v1.31.1...v1.32.0](https://github.com/knocklabs/knock-node/compare/v1.31.1...v1.32.0)

### Features

* **api:** api update ([cd73fed](https://github.com/knocklabs/knock-node/commit/cd73fed16de9aa6597f14d2bb89161dd001ac349))

## 1.31.1 (2026-04-22)

Full Changelog: [v1.31.0...v1.31.1](https://github.com/knocklabs/knock-node/compare/v1.31.0...v1.31.1)

### Chores

* **internal:** more robust bootstrap script ([545455e](https://github.com/knocklabs/knock-node/commit/545455eed303badf45112b18188bc36624837b3f))

## 1.31.0 (2026-04-21)

Full Changelog: [v1.30.0...v1.31.0](https://github.com/knocklabs/knock-node/compare/v1.30.0...v1.31.0)

### Features

* **KNO-12791:** Add workflow recipient run APIs ([f0bf2cc](https://github.com/knocklabs/knock-node/commit/f0bf2ccfa6d9fb398ffeb70fd5f1c4b905b2538a))


### Chores

* **tests:** bump steady to v0.22.1 ([20638d8](https://github.com/knocklabs/knock-node/commit/20638d8a4040ca2c51be37614d4019d8c3382aa2))

## 1.30.0 (2026-04-13)

Full Changelog: [v1.29.1...v1.30.0](https://github.com/knocklabs/knock-node/compare/v1.29.1...v1.30.0)

### Features

* **api:** added new unset preferences methods ([ef034f3](https://github.com/knocklabs/knock-node/commit/ef034f36e92bf1c434e00ea0b80453b51ad91e3e))
* **api:** api update ([e97ff73](https://github.com/knocklabs/knock-node/commit/e97ff730dffebf77d06c6da64744a2a2f5136843))
* **api:** api update ([6ba7797](https://github.com/knocklabs/knock-node/commit/6ba7797aebc629cb526a4e94135cf7eb47aac125))
* **api:** api update ([b861ef8](https://github.com/knocklabs/knock-node/commit/b861ef8de13319abf08c625db1017204462603d7))
* **api:** api update ([b69ef25](https://github.com/knocklabs/knock-node/commit/b69ef2577adc95ab16203d993339aa0ea61e10fe))
* **api:** api update ([7f43057](https://github.com/knocklabs/knock-node/commit/7f430574c1cfba14a9a64e7c005bcd6aa9e932ca))
* **api:** api update ([836bb54](https://github.com/knocklabs/knock-node/commit/836bb545eef70224951f4fef62ba476356251d7c))
* **api:** api update ([9504247](https://github.com/knocklabs/knock-node/commit/9504247796eee3a347e76f82b8c4c41865a04e1d))
* **api:** api update ([5e38188](https://github.com/knocklabs/knock-node/commit/5e38188721aaa8f4c02f2f26590def5d7f34d5e9))
* **api:** api update ([db628a2](https://github.com/knocklabs/knock-node/commit/db628a2e75c5c20edc78fa7119ae4b7dcb13214c))
* **api:** api update ([36949fb](https://github.com/knocklabs/knock-node/commit/36949fbadf62cf10c2408bb50b1d2f841f050caa))


### Bug Fixes

* **client:** preserve URL params already embedded in path ([9b062b3](https://github.com/knocklabs/knock-node/commit/9b062b31792b4b68ecaf9d9a10d5810436d6b4af))
* fix request delays for retrying to be more respectful of high requested delays ([b9d1d6a](https://github.com/knocklabs/knock-node/commit/b9d1d6a6184a9c8a44b3ff2ae5ad078f70c25ef7))
* **internal:** gitignore generated `oidc` dir ([24c5041](https://github.com/knocklabs/knock-node/commit/24c5041546fa26d3f8069cf7e670d47937310300))


### Chores

* **ci:** skip lint on metadata-only changes ([5f134e8](https://github.com/knocklabs/knock-node/commit/5f134e85d9ab31775099acbb12a86c575e7ebc5f))
* **ci:** skip uploading artifacts on stainless-internal branches ([6951420](https://github.com/knocklabs/knock-node/commit/6951420c874a6d8d3b2f72147dda6fe200ede0eb))
* **docs:** add missing descriptions ([58eb5c2](https://github.com/knocklabs/knock-node/commit/58eb5c2402344441b4d61bd2f9a31378f53c07b5))
* **internal:** codegen related update ([60581bb](https://github.com/knocklabs/knock-node/commit/60581bba25aca1143614599f509726a32c430331))
* **internal:** codegen related update ([6bceb8d](https://github.com/knocklabs/knock-node/commit/6bceb8dc2acc3efd3a8f94adfcd0bf6441443a9e))
* **internal:** move stringifyQuery implementation to internal function ([2433b0f](https://github.com/knocklabs/knock-node/commit/2433b0f9ab93b11cc1c83ff95d91f10bab156b95))
* **internal:** tweak CI branches ([b444a1e](https://github.com/knocklabs/knock-node/commit/b444a1e9af56007830e0a84e5790dab0b8aa0d61))
* **internal:** update dependencies to address dependabot vulnerabilities ([4757ded](https://github.com/knocklabs/knock-node/commit/4757ded700b3402adeab0e14d86e450f4bd5d869))
* **internal:** update gitignore ([7006260](https://github.com/knocklabs/knock-node/commit/700626039d62c24034a9d1d26e706d2f001f7ecf))
* **internal:** update multipart form array serialization ([5f7eac1](https://github.com/knocklabs/knock-node/commit/5f7eac13ba37412baddb30bca3dd821a5089bec8))
* **test:** do not count install time for mock server timeout ([c1d697b](https://github.com/knocklabs/knock-node/commit/c1d697b1236c6f085fb718e397ac7d586635fe53))
* **tests:** bump steady to v0.19.4 ([5bd98bb](https://github.com/knocklabs/knock-node/commit/5bd98bb370c4ea54f46749d6f6986334d0c35dfd))
* **tests:** bump steady to v0.19.5 ([b7e38fb](https://github.com/knocklabs/knock-node/commit/b7e38fb3b3cfec0b500d96ad2aede4f937339366))
* **tests:** bump steady to v0.19.6 ([e9e77d9](https://github.com/knocklabs/knock-node/commit/e9e77d904b7b76e988001541d0281e7e8a0a2e72))
* **tests:** bump steady to v0.19.7 ([62ad605](https://github.com/knocklabs/knock-node/commit/62ad605d593c67911dda29d0b159cbae75e1a8a0))
* **tests:** bump steady to v0.20.1 ([f4e9d22](https://github.com/knocklabs/knock-node/commit/f4e9d22ef5d912c906d1e5970b63501bb1c9780d))
* **tests:** bump steady to v0.20.2 ([b5e1e99](https://github.com/knocklabs/knock-node/commit/b5e1e997ecabf5601d75cf8ad0bc47492141686a))


### Documentation

* improve examples ([60a0422](https://github.com/knocklabs/knock-node/commit/60a0422ff4bdd63d288eb7164d598cd9950d8f5d))


### Refactors

* **tests:** switch from prism to steady ([631277a](https://github.com/knocklabs/knock-node/commit/631277a66afa889d5ece4cfb7087c9c657dba98d))

## 1.29.1 (2026-02-23)

Full Changelog: [v1.29.0...v1.29.1](https://github.com/knocklabs/knock-node/compare/v1.29.0...v1.29.1)

### Chores

* update SDK settings ([8860951](https://github.com/knocklabs/knock-node/commit/886095149e61025945d3f3456776392160b4e1fd))

## 1.29.0 (2026-02-23)

Full Changelog: [v1.28.0...v1.29.0](https://github.com/knocklabs/knock-node/compare/v1.28.0...v1.29.0)

### Features

* **api:** api update ([f1a0849](https://github.com/knocklabs/knock-node/commit/f1a0849dfe21babc2c872e59f5f06a8a40bc77d6))
* **api:** api update ([8cf1cb9](https://github.com/knocklabs/knock-node/commit/8cf1cb904850e248e85fe6fcf0dc5716c49b43db))
* **api:** api update ([ed982d3](https://github.com/knocklabs/knock-node/commit/ed982d39a49d9e088e1e9d14e49f363ce7845e72))
* **api:** api update ([45054df](https://github.com/knocklabs/knock-node/commit/45054dfc1940893305dbf902f8d0b83ad4f57aa4))
* **api:** api update ([4bbd1e1](https://github.com/knocklabs/knock-node/commit/4bbd1e147c3c2c4a0003e255f365a7de6fd3670d))
* **api:** api update ([2b49b60](https://github.com/knocklabs/knock-node/commit/2b49b60b0aaabfcebdc6aae066f3b40c2af13809))
* **api:** api update ([79f1bfe](https://github.com/knocklabs/knock-node/commit/79f1bfe1cfdd25fda0ddc823c9dffa6f07fa08b9))
* **api:** api update ([dfcbdc9](https://github.com/knocklabs/knock-node/commit/dfcbdc952b7e7d2ad619cd1bbf1e0e8eb445c18a))
* **api:** api update ([c4707a2](https://github.com/knocklabs/knock-node/commit/c4707a23b196e3af7f6878f5ca0651d11999f73f))
* **api:** api update ([b612191](https://github.com/knocklabs/knock-node/commit/b6121912872235644a76d4f5df5c260c41fc2b74))
* **api:** api update ([8ff53b4](https://github.com/knocklabs/knock-node/commit/8ff53b4798307b7d4a3feb5febdb3bfb3c039c43))
* **api:** api update ([77ebc62](https://github.com/knocklabs/knock-node/commit/77ebc623dcba86c33fd0685bf622fb372be47b91))
* **api:** api update ([510da52](https://github.com/knocklabs/knock-node/commit/510da5211c4d52dc3ff9aedc0a95a1ce689bd1dd))
* **api:** api update ([4ef0068](https://github.com/knocklabs/knock-node/commit/4ef00687d3d26bd308a9e4f4540492c4f6bbe3c7))
* **api:** api update ([9aa302a](https://github.com/knocklabs/knock-node/commit/9aa302a18b8ce1b77a6d07c418e328640084bf04))
* **api:** api update ([35bdbf0](https://github.com/knocklabs/knock-node/commit/35bdbf0694f7f29d5b5e4ad38d18d9a5fcec2f94))
* **api:** api update ([026e846](https://github.com/knocklabs/knock-node/commit/026e8466fb87b4f879755f222ad526ba8db956e8))
* **api:** api update ([10316df](https://github.com/knocklabs/knock-node/commit/10316df12a84166f5b2933be7a5aa73f9e43cec6))
* **api:** api update ([8fecb72](https://github.com/knocklabs/knock-node/commit/8fecb721112dee9e4b106d42f297c174a4271361))
* **api:** api update ([bf382c0](https://github.com/knocklabs/knock-node/commit/bf382c0bf162077e7c28b65551085f461f8592c0))


### Bug Fixes

* **client:** avoid memory leak with abort signals ([d8cb362](https://github.com/knocklabs/knock-node/commit/d8cb36276de54fa1328b5b8bcae66ba5b3ce1aad))
* **client:** avoid removing abort listener too early ([dfe3e70](https://github.com/knocklabs/knock-node/commit/dfe3e705d5a5c9ab74c1885f6b7ed8f563b3662b))
* **docs/contributing:** correct pnpm link command ([439d2eb](https://github.com/knocklabs/knock-node/commit/439d2ebd0f3416446b496cb423ee1b12a1ddc5ff))


### Chores

* **ci:** upgrade `actions/github-script` ([d3c6eed](https://github.com/knocklabs/knock-node/commit/d3c6eed42a83abd3e529c299edf4fa61b67ed58a))
* **client:** do not parse responses with empty content-length ([5feca1e](https://github.com/knocklabs/knock-node/commit/5feca1ec81e627f3ffadcd5ae4a406bdb2e80a65))
* **client:** restructure abort controller binding ([dbc9d1a](https://github.com/knocklabs/knock-node/commit/dbc9d1a37f329b417592bcda6d5b79f5f9f705cc))
* **internal/client:** fix form-urlencoded requests ([d70cd83](https://github.com/knocklabs/knock-node/commit/d70cd83026b494bfce38bf9733c9dc30190ad7eb))
* **internal:** avoid type checking errors with ts-reset ([666d1b4](https://github.com/knocklabs/knock-node/commit/666d1b444d89c58b59e30dd59b53d9e38497dc42))
* **internal:** codegen related update ([5def577](https://github.com/knocklabs/knock-node/commit/5def577b5e605cdd62e2d8e98d98543fc936e0b9))
* **internal:** fix pagination internals not accepting option promises ([311a889](https://github.com/knocklabs/knock-node/commit/311a889981ab8f3531e41633039106ce421f0f7c))
* **internal:** update `actions/checkout` version ([2048a84](https://github.com/knocklabs/knock-node/commit/2048a84ada13831beeb378d9b938bedf2f78eba4))
* update mock server docs ([f8e68be](https://github.com/knocklabs/knock-node/commit/f8e68be9c029ad400225d6df05e33a26a78cb22e))

## 1.28.0 (2026-01-15)

Full Changelog: [v1.27.0...v1.28.0](https://github.com/knocklabs/knock-node/compare/v1.27.0...v1.28.0)

### Features

* **api:** api update ([c1b0cc6](https://github.com/knocklabs/knock-node/commit/c1b0cc69997f6ab19c11aae57d8efcac0ccbe946))


### Chores

* break long lines in snippets into multiline ([f3328b4](https://github.com/knocklabs/knock-node/commit/f3328b46674d1e5ba50e9b4f884926dcd4ef7e3c))
* **internal:** codegen related update ([c48d266](https://github.com/knocklabs/knock-node/commit/c48d2661b5cff60d817390c3e44c646b2c9d859f))
* **internal:** upgrade babel, qs, js-yaml ([8df5742](https://github.com/knocklabs/knock-node/commit/8df5742b2bc264a09c6bf12e90fd6929b4781d01))

## 1.27.0 (2025-12-29)

Full Changelog: [v1.26.0...v1.27.0](https://github.com/knocklabs/knock-node/compare/v1.26.0...v1.27.0)

### Features

* **tokenSigner:** add optional jti claim to prevent duplicate tokens ([#147](https://github.com/knocklabs/knock-node/issues/147)) ([66bd591](https://github.com/knocklabs/knock-node/commit/66bd5913d8160c6f41c988cf351a8a663df96702))

## 1.26.0 (2025-12-09)

Full Changelog: [v1.25.0...v1.26.0](https://github.com/knocklabs/knock-node/compare/v1.25.0...v1.26.0)

### Features

* **api:** api update ([f725bc6](https://github.com/knocklabs/knock-node/commit/f725bc60dd56a2db4a485dab40b8f852d1dd1f4b))
* **api:** api update ([9bb80a2](https://github.com/knocklabs/knock-node/commit/9bb80a2f12b80d773655e162e35f560c0066cc93))
* **api:** api update ([657abef](https://github.com/knocklabs/knock-node/commit/657abefcffbad720025ef80c094ef7ab975d6dec))

## 1.25.0 (2025-12-05)

Full Changelog: [v1.24.0...v1.25.0](https://github.com/knocklabs/knock-node/compare/v1.24.0...v1.25.0)

### Features

* **api:** api update ([e8dbe57](https://github.com/knocklabs/knock-node/commit/e8dbe57590f3b3edfe09b803c39ca37e82d582bb))


### Bug Fixes

* **mcp:** correct code tool API endpoint ([13d5357](https://github.com/knocklabs/knock-node/commit/13d535776c5cc97e45883f3b631ecd06f2be83c5))
* **mcp:** return correct lines on typescript errors ([a2343bf](https://github.com/knocklabs/knock-node/commit/a2343bf76d4d5cd0b683afae088eb3f201ffa70a))


### Chores

* **client:** fix logger property type ([422d2a7](https://github.com/knocklabs/knock-node/commit/422d2a79a1dca5f0841fa428487d62c0bbc456a8))
* **internal:** codegen related update ([613af21](https://github.com/knocklabs/knock-node/commit/613af214cfea08cd46e10dda5292bd0b21b68dd3))
* **internal:** codegen related update ([281a4e4](https://github.com/knocklabs/knock-node/commit/281a4e400fff105dea85135fdcd35fafe7ebbe7e))
* **internal:** upgrade eslint ([6f09ada](https://github.com/knocklabs/knock-node/commit/6f09adab71cfc9fa0a12faf1ae462be25b0592d8))

## 1.24.0 (2025-11-20)

Full Changelog: [v1.23.0...v1.24.0](https://github.com/knocklabs/knock-node/compare/v1.23.0...v1.24.0)

### Features

* **api:** Add bulk delete subscriptions ([2adc8a2](https://github.com/knocklabs/knock-node/commit/2adc8a26d9d793ab1c7e392320f5dd9df74ad07f))
* **api:** api update ([a7ff6e1](https://github.com/knocklabs/knock-node/commit/a7ff6e115f0b8f1663c177a357635ac8d7bbf320))

## 1.23.0 (2025-11-19)

Full Changelog: [v1.22.1...v1.23.0](https://github.com/knocklabs/knock-node/compare/v1.22.1...v1.23.0)

### Features

* **api:** api update ([cffe5ad](https://github.com/knocklabs/knock-node/commit/cffe5ad1022c5404e5ae9cd8540e18b0c6cbe85c))

## 1.22.1 (2025-11-12)

Full Changelog: [v1.22.0...v1.22.1](https://github.com/knocklabs/knock-node/compare/v1.22.0...v1.22.1)

### Bug Fixes

* **kno-9922:** fix unexpected 422 errors, better array handling ([#141](https://github.com/knocklabs/knock-node/issues/141)) ([a265a62](https://github.com/knocklabs/knock-node/commit/a265a62525147707ada8524b839ea754a9a7bcf3))

## 1.22.0 (2025-11-07)

Full Changelog: [v1.21.0...v1.22.0](https://github.com/knocklabs/knock-node/compare/v1.21.0...v1.22.0)

### Features

* **api:** api update ([4101e59](https://github.com/knocklabs/knock-node/commit/4101e595ed49391a31fcfede5cb5520e899b907a))
* **api:** api update ([a9ab9c2](https://github.com/knocklabs/knock-node/commit/a9ab9c2304d4d0b4ad89ee89d7c02a40cb4bbffc))
* **api:** api update ([ec69761](https://github.com/knocklabs/knock-node/commit/ec697610ee6debb36513ab603d6cc5b2bc1b4bc1))
* **api:** api update ([db3f887](https://github.com/knocklabs/knock-node/commit/db3f8877a8fbaff81be5afa8009babb280c6b278))
* **api:** api update ([0856821](https://github.com/knocklabs/knock-node/commit/0856821f07617745297f0bb399e4af91d0d2515b))
* **api:** api update ([c5c9bfc](https://github.com/knocklabs/knock-node/commit/c5c9bfc55d80633fba0127fbdb8d0e6352112c09))
* **api:** support specifying a branch ([fb9ffe0](https://github.com/knocklabs/knock-node/commit/fb9ffe0eb4c9b704fcb6dab7be7dad466f6392a0))
* correct channel data schemas ([80c1f82](https://github.com/knocklabs/knock-node/commit/80c1f8217463c80ead6424c3e6a1954d0d3a5fba))

## 1.21.0 (2025-10-24)

Full Changelog: [v1.20.0...v1.21.0](https://github.com/knocklabs/knock-node/compare/v1.20.0...v1.21.0)

### Features

* **api:** api update ([84663aa](https://github.com/knocklabs/knock-node/commit/84663aa656c831dd682d3be8386420ad536572d4))
* **api:** api update ([e768187](https://github.com/knocklabs/knock-node/commit/e768187a2295fb584967d884d3c61b2893ab33bc))
* **api:** api update ([d100fa3](https://github.com/knocklabs/knock-node/commit/d100fa3559c73438ca544e113c79114f71ab6901))
* **api:** api update ([90cb9fd](https://github.com/knocklabs/knock-node/commit/90cb9fdd7810f58821c75911469fd2d871361820))
* **api:** api update ([9187675](https://github.com/knocklabs/knock-node/commit/9187675bf84ca91b29a2d33bd5d27caa88c61307))
* **api:** api update ([4bb96bc](https://github.com/knocklabs/knock-node/commit/4bb96bc2ff6b8bd9bb2a5cd001fd760d2552c2e6))

## 1.20.0 (2025-10-07)

Full Changelog: [v1.19.0...v1.20.0](https://github.com/knocklabs/knock-node/compare/v1.19.0...v1.20.0)

### Features

* **api:** api update ([5332cee](https://github.com/knocklabs/knock-node/commit/5332ceef91ceb3134407d4ff2a9a42e7cfd9a97b))
* **api:** manual updates ([3fff2b6](https://github.com/knocklabs/knock-node/commit/3fff2b6e43fc1db2725de7fe6f6da7985193f44b))


### Chores

* **internal:** use npm pack for build uploads ([f900cd4](https://github.com/knocklabs/knock-node/commit/f900cd44f714dd6cdaf589931681965e9e8144ca))
* **jsdoc:** fix [@link](https://github.com/link) annotations to refer only to parts of the package‘s public interface ([35695a0](https://github.com/knocklabs/knock-node/commit/35695a0973d1d7db3c674591805b53114d985c32))

## 1.19.0 (2025-10-01)

Full Changelog: [v1.18.0...v1.19.0](https://github.com/knocklabs/knock-node/compare/v1.18.0...v1.19.0)

### Features

* **api:** api update ([77638d5](https://github.com/knocklabs/knock-node/commit/77638d578e7d53320b6e769d5529220bb3032f42))
* **api:** api update ([80cd964](https://github.com/knocklabs/knock-node/commit/80cd9646d8bcfaebd9c18fb6c308f4693366d7f0))


### Bug Fixes

* **KNO-9860:** fix user token signing examples in README ([#136](https://github.com/knocklabs/knock-node/issues/136)) ([e647568](https://github.com/knocklabs/knock-node/commit/e64756843ea9ac4957e3d9a562f8edcf0af57a53))


### Performance Improvements

* faster formatting ([93c8fe7](https://github.com/knocklabs/knock-node/commit/93c8fe7d6ec9be9f1cd70029181f4d3e58e37193))


### Chores

* **internal:** codegen related update ([eee4c5f](https://github.com/knocklabs/knock-node/commit/eee4c5f2399cc92ed164e3e39d04de15225d4699))
* **internal:** fix incremental formatting in some cases ([d1e199e](https://github.com/knocklabs/knock-node/commit/d1e199e9cc4e51b35adde1a4b4015e70c7044dd6))
* **internal:** ignore .eslintcache ([8d12e3e](https://github.com/knocklabs/knock-node/commit/8d12e3e558cfba633c8009800c30f92678c77acb))
* **internal:** remove .eslintcache ([fce85c8](https://github.com/knocklabs/knock-node/commit/fce85c8d4514d331a46d1ae8b03fcdec24b176cc))
* **internal:** remove deprecated `compilerOptions.baseUrl` from tsconfig.json ([cf940cd](https://github.com/knocklabs/knock-node/commit/cf940cdc4441f19b125780dc361a0d3ad868204a))

## 1.18.0 (2025-09-23)

Full Changelog: [v1.17.1...v1.18.0](https://github.com/knocklabs/knock-node/compare/v1.17.1...v1.18.0)

### Features

* **api:** api update ([d47cc78](https://github.com/knocklabs/knock-node/commit/d47cc781186968c35b7551e6dfcf523f13d47921))

## 1.17.1 (2025-09-22)

Full Changelog: [v1.17.0...v1.17.1](https://github.com/knocklabs/knock-node/compare/v1.17.0...v1.17.1)

### Chores

* improve example values ([e7a8b53](https://github.com/knocklabs/knock-node/commit/e7a8b53211f82d9580504347bcd73d0886863545))

## 1.17.0 (2025-09-22)

Full Changelog: [v1.16.0...v1.17.0](https://github.com/knocklabs/knock-node/compare/v1.16.0...v1.17.0)

### Features

* **api:** set idempotency key header by default ([f19ec37](https://github.com/knocklabs/knock-node/commit/f19ec372180d04133b2f7657fe38a437519ca4b9))


### Chores

* do not install brew dependencies in ./scripts/bootstrap by default ([1795340](https://github.com/knocklabs/knock-node/commit/1795340bdd014b2e2522f308bd640b508c47fb48))

## 1.16.0 (2025-09-10)

Full Changelog: [v1.15.0...v1.16.0](https://github.com/knocklabs/knock-node/compare/v1.15.0...v1.16.0)

### Features

* **api:** api update ([62c7845](https://github.com/knocklabs/knock-node/commit/62c784534fdadba68bca5d42d9708dde8a7dbe67))


### Bug Fixes

* coerce nullable values to undefined ([6f07ab2](https://github.com/knocklabs/knock-node/commit/6f07ab22181250955c66e57883bec15ab34913ec))

## 1.15.0 (2025-09-05)

Full Changelog: [v1.14.1...v1.15.0](https://github.com/knocklabs/knock-node/compare/v1.14.1...v1.15.0)

### Features

* **api:** api update ([a291a6c](https://github.com/knocklabs/knock-node/commit/a291a6cd91b00b90bd6c07ccd22283de267f869b))
* **api:** api update ([845c62a](https://github.com/knocklabs/knock-node/commit/845c62ac02dedb8e0cfccae924bc9350665506ad))
* **api:** api update ([4f03bd4](https://github.com/knocklabs/knock-node/commit/4f03bd42c4f2fee45e6c667cab056a2495de0a43))
* **api:** api update ([5f621ec](https://github.com/knocklabs/knock-node/commit/5f621ec21bbb83e221ea03310c7f913c4adcf34f))
* **api:** api update ([f1c3e8b](https://github.com/knocklabs/knock-node/commit/f1c3e8b38db5003a52201ef8bda7e872a8b774d7))
* **api:** api update ([96e40b6](https://github.com/knocklabs/knock-node/commit/96e40b687d616e5728744adf2bd6809e8d1fef7e))
* **api:** api update ([0389e07](https://github.com/knocklabs/knock-node/commit/0389e07e637c02ad816249abcacdea424dbb9024))


### Chores

* ci build action ([060873f](https://github.com/knocklabs/knock-node/commit/060873fdfe67ebe7d3d555e148c554cd7bc18cb1))

## 1.14.1 (2025-08-28)

Full Changelog: [v1.14.0...v1.14.1](https://github.com/knocklabs/knock-node/compare/v1.14.0...v1.14.1)

### Chores

* **internal:** update global Error reference ([f110897](https://github.com/knocklabs/knock-node/commit/f110897880cf5d82c6ccbe54edfa24707cc59a0b))

## 1.14.0 (2025-08-27)

Full Changelog: [v1.13.0...v1.14.0](https://github.com/knocklabs/knock-node/compare/v1.13.0...v1.14.0)

### Features

* **api:** api update ([e5404d7](https://github.com/knocklabs/knock-node/commit/e5404d7343b7d90bc3b09ae764541498ae878439))

## 1.13.0 (2025-08-23)

Full Changelog: [v1.12.1...v1.13.0](https://github.com/knocklabs/knock-node/compare/v1.12.1...v1.13.0)

### Features

* **mcp:** add code execution tool ([c8ced1f](https://github.com/knocklabs/knock-node/commit/c8ced1fda57e2d1291fb9ebf5e9d99dae54932ce))


### Bug Fixes

* **KNO-9523:** import jose statically ([#124](https://github.com/knocklabs/knock-node/issues/124)) ([5007d42](https://github.com/knocklabs/knock-node/commit/5007d4262aab9a3e8161ccb9367600aef1c2da07))


### Chores

* add package to package.json ([6c82f3a](https://github.com/knocklabs/knock-node/commit/6c82f3ac71568c0b507be10243a04fb6fba0d5b0))
* **client:** qualify global Blob ([4abb378](https://github.com/knocklabs/knock-node/commit/4abb378f49de6e0800eb163f72bdb43790ac684d))
* **KNO-9521:** add CJS instructions to README ([#126](https://github.com/knocklabs/knock-node/issues/126)) ([a567528](https://github.com/knocklabs/knock-node/commit/a567528e15b88ba13061cd071f5b37d391b369f1))
* update CI script ([693a157](https://github.com/knocklabs/knock-node/commit/693a157cf0185fd04860076cfa0405d1df0c5fb6))

## 1.12.1 (2025-08-19)

Full Changelog: [v1.12.0...v1.12.1](https://github.com/knocklabs/knock-node/compare/v1.12.0...v1.12.1)

### Bug Fixes

* **KNO-9510:** fix token signing and grant exports ([#122](https://github.com/knocklabs/knock-node/issues/122)) ([d7b45dd](https://github.com/knocklabs/knock-node/commit/d7b45dd69a4a9e18c0654669e963f71d69b233f4))

## 1.12.0 (2025-08-15)

Full Changelog: [v1.11.8...v1.12.0](https://github.com/knocklabs/knock-node/compare/v1.11.8...v1.12.0)

### Features

* **api:** api update ([edbcbeb](https://github.com/knocklabs/knock-node/commit/edbcbeb76e86071a770f40b7cc1dbaf0f4d1e9fc))


### Chores

* **internal:** formatting change ([45c032a](https://github.com/knocklabs/knock-node/commit/45c032aacfd31a5f4985dd9fc3d400e063b33791))

## 1.11.8 (2025-08-15)

Full Changelog: [v1.11.7...v1.11.8](https://github.com/knocklabs/knock-node/compare/v1.11.7...v1.11.8)

### Chores

* **deps:** update dependency @types/node to v20.17.58 ([bee2dd7](https://github.com/knocklabs/knock-node/commit/bee2dd75100cbe6aaf5c6fdba11659ea8f3ad326))

## 1.11.7 (2025-08-13)

Full Changelog: [v1.11.6...v1.11.7](https://github.com/knocklabs/knock-node/compare/v1.11.6...v1.11.7)

### Chores

* **internal:** codegen related update ([78ca4b3](https://github.com/knocklabs/knock-node/commit/78ca4b338c5856261a031bcac795939232017fe0))

## 1.11.6 (2025-08-11)

Full Changelog: [v1.11.5...v1.11.6](https://github.com/knocklabs/knock-node/compare/v1.11.5...v1.11.6)

### Bug Fixes

* properly serialize arrays of objects in query params ([#117](https://github.com/knocklabs/knock-node/issues/117)) ([c7b5aff](https://github.com/knocklabs/knock-node/commit/c7b5affbd242d0460059c7b3f802b496148fbd06))

## 1.11.5 (2025-08-11)

Full Changelog: [v1.11.4...v1.11.5](https://github.com/knocklabs/knock-node/compare/v1.11.4...v1.11.5)

### Chores

* **internal:** update comment in script ([abf094c](https://github.com/knocklabs/knock-node/commit/abf094c3da35438c2b45e1abf36b72e305f0d977))

## 1.11.4 (2025-08-09)

Full Changelog: [v1.11.3...v1.11.4](https://github.com/knocklabs/knock-node/compare/v1.11.3...v1.11.4)

### Chores

* update @stainless-api/prism-cli to v5.15.0 ([84cb94c](https://github.com/knocklabs/knock-node/commit/84cb94c8f0480fea39e58019e7ce958c98d71e99))

## 1.11.3 (2025-08-07)

Full Changelog: [v1.11.2...v1.11.3](https://github.com/knocklabs/knock-node/compare/v1.11.2...v1.11.3)

### Chores

* **internal:** move publish config ([76695ff](https://github.com/knocklabs/knock-node/commit/76695ffe2e870f0eb1c49bb6ee92b22d95cfb67f))

## 1.11.2 (2025-07-30)

Full Changelog: [v1.11.1...v1.11.2](https://github.com/knocklabs/knock-node/compare/v1.11.1...v1.11.2)

### Chores

* **internal:** remove redundant imports config ([886ee19](https://github.com/knocklabs/knock-node/commit/886ee1958eb0c168147f93ae660a4b78380a9099))

## 1.11.1 (2025-07-15)

Full Changelog: [v1.11.0...v1.11.1](https://github.com/knocklabs/knock-node/compare/v1.11.0...v1.11.1)

### Bug Fixes

* add `jose` as dependency, export `signUserToken` from package root ([#109](https://github.com/knocklabs/knock-node/issues/109)) ([061cd3f](https://github.com/knocklabs/knock-node/commit/061cd3f07afc2221f239a83f096feefd5be22754))

## 1.11.0 (2025-07-10)

Full Changelog: [v1.10.3...v1.11.0](https://github.com/knocklabs/knock-node/compare/v1.10.3...v1.11.0)

### Features

* **api:** api update ([647d271](https://github.com/knocklabs/knock-node/commit/647d2714cda96e42ac0a7816b3da0130a83978db))
* **api:** api update ([7a4ae6b](https://github.com/knocklabs/knock-node/commit/7a4ae6b5a7ed2317ffabb62d0ea762f292ee83a4))
* **api:** api update ([c713cd6](https://github.com/knocklabs/knock-node/commit/c713cd61a345818a81c51bd3467c566306c4d39a))
* **api:** api update ([cc912aa](https://github.com/knocklabs/knock-node/commit/cc912aa8707cebfd79d0301b471c1f38bce27d63))


### Bug Fixes

* **ci:** release-doctor — report correct token name ([90c9bdd](https://github.com/knocklabs/knock-node/commit/90c9bdd59997ee1fd2fcd4e81f6869687e256dca))
* **client:** get fetchOptions type more reliably ([556dcce](https://github.com/knocklabs/knock-node/commit/556dcce102e461b5578627b9d007b3a6d90c92e3))


### Chores

* add docs to RequestOptions type ([4fc8c09](https://github.com/knocklabs/knock-node/commit/4fc8c09b1814c7889f4948bec2bd87d5805d24e4))
* **ci:** only run for pushes and fork pull requests ([4a906c7](https://github.com/knocklabs/knock-node/commit/4a906c7eef1f1eb31ea94d28107e9ae58a1417b2))
* **client:** improve path param validation ([f9dc449](https://github.com/knocklabs/knock-node/commit/f9dc44909dfaf17278992d446caa389f10748f06))
* make some internal functions async ([fde6b31](https://github.com/knocklabs/knock-node/commit/fde6b318974a544bfc349597ec8afdda10a5c950))


### Refactors

* **types:** replace Record with mapped types ([8377542](https://github.com/knocklabs/knock-node/commit/83775423c67655fe2c5e5c1b7449b355d1cf6d22))

## 1.10.3 (2025-06-21)

Full Changelog: [v1.10.2...v1.10.3](https://github.com/knocklabs/knock-node/compare/v1.10.2...v1.10.3)

### Bug Fixes

* **client:** explicitly copy fetch in withOptions ([64b02a4](https://github.com/knocklabs/knock-node/commit/64b02a41d3110a7e336cba8ca38fd6af33785ed3))

## 1.10.2 (2025-06-19)

Full Changelog: [v1.10.1...v1.10.2](https://github.com/knocklabs/knock-node/compare/v1.10.1...v1.10.2)

### Chores

* **readme:** use better example snippet for undocumented params ([5b521fb](https://github.com/knocklabs/knock-node/commit/5b521fbfa92dcccd78811f33c6f7e962dd86639f))

## 1.10.1 (2025-06-18)

Full Changelog: [v1.10.0...v1.10.1](https://github.com/knocklabs/knock-node/compare/v1.10.0...v1.10.1)

### Chores

* **readme:** update badges ([a4c5e03](https://github.com/knocklabs/knock-node/commit/a4c5e03d3eb8f10c021c89487db0432cb68e7a0d))

## 1.10.0 (2025-06-17)

Full Changelog: [v1.9.0...v1.10.0](https://github.com/knocklabs/knock-node/compare/v1.9.0...v1.10.0)

### Features

* **client:** add support for endpoint-specific base URLs ([42eb7ac](https://github.com/knocklabs/knock-node/commit/42eb7ac920ef5a9a417dfd244868ce622d38305a))


### Chores

* **ci:** enable for pull requests ([427b10d](https://github.com/knocklabs/knock-node/commit/427b10df21ade119adc06c0ccd829587ab215ca0))
* **client:** refactor imports ([9a339e7](https://github.com/knocklabs/knock-node/commit/9a339e70b524b141a2ce3ef6bbd10bdd3ae92efd))

## 1.9.0 (2025-06-14)

Full Changelog: [v1.8.0...v1.9.0](https://github.com/knocklabs/knock-node/compare/v1.8.0...v1.9.0)

### Features

* **api:** api update ([25f4db0](https://github.com/knocklabs/knock-node/commit/25f4db034504609b4207883856e3249e1c628e2b))


### Bug Fixes

* publish script — handle NPM errors correctly ([989cb57](https://github.com/knocklabs/knock-node/commit/989cb57f585f7984cb6cdead765c4e1c5da4a94e))


### Chores

* **internal:** add pure annotations, make base APIResource abstract ([eb478b7](https://github.com/knocklabs/knock-node/commit/eb478b799a1ecd96bae6ed839a6eeec93d33fb5f))

## 1.8.0 (2025-06-12)

Full Changelog: [v1.7.0...v1.8.0](https://github.com/knocklabs/knock-node/compare/v1.7.0...v1.8.0)

### Features

* **api:** api update ([f48813c](https://github.com/knocklabs/knock-node/commit/f48813ce61f984e01549870970dc681b946ddd59))
* **api:** api update ([e83278e](https://github.com/knocklabs/knock-node/commit/e83278eec9c6216d8c3dccd293c067959bf6bf9d))


### Bug Fixes

* **kno-8729:** use jose instead of crypto so token signing works with vercel edge runtime ([#101](https://github.com/knocklabs/knock-node/issues/101)) ([698ffcc](https://github.com/knocklabs/knock-node/commit/698ffcc70f2ea352f0ef3aaf0b3f8abe6922e4bc))


### Chores

* avoid type error in certain environments ([e6c0c70](https://github.com/knocklabs/knock-node/commit/e6c0c7080a86996246bab9de762305e247ef74bd))

## 1.7.0 (2025-06-06)

Full Changelog: [v1.6.0...v1.7.0](https://github.com/knocklabs/knock-node/compare/v1.6.0...v1.7.0)

### Features

* **api:** api update ([66e8b25](https://github.com/knocklabs/knock-node/commit/66e8b25c66685eb4e854511802b411e961067a9a))

## 1.6.0 (2025-06-04)

Full Changelog: [v1.5.0...v1.6.0](https://github.com/knocklabs/knock-node/compare/v1.5.0...v1.6.0)

### Features

* **api:** api update ([815d827](https://github.com/knocklabs/knock-node/commit/815d8276d76e3c91bf1ecc21909cdbf84e3ba71f))


### Chores

* adjust eslint.config.mjs ignore pattern ([eca74d1](https://github.com/knocklabs/knock-node/commit/eca74d1e3849c4c21ea142aa4627e72e3667d0d4))
* **docs:** use top-level-await in example snippets ([3723e9d](https://github.com/knocklabs/knock-node/commit/3723e9d73ce3e5786b0323297fcd489080923045))
* **internal:** fix readablestream types in node 20 ([0ba897c](https://github.com/knocklabs/knock-node/commit/0ba897c8ce8d58fd18fd622711ba92cf08f44b6b))

## 1.5.0 (2025-05-31)

Full Changelog: [v1.4.1...v1.5.0](https://github.com/knocklabs/knock-node/compare/v1.4.1...v1.5.0)

### Features

* **api:** api update ([433ddfd](https://github.com/knocklabs/knock-node/commit/433ddfdb6175b075fcdeb078c5e01bb1c973340d))


### Chores

* **deps:** bump eslint-plugin-prettier ([696950a](https://github.com/knocklabs/knock-node/commit/696950aee5d13ffca157b2aa32815c826d943e47))
* **internal:** update jest config ([70e7efc](https://github.com/knocklabs/knock-node/commit/70e7efce685e76413eea43a23b4e185a75098a04))

## 1.4.1 (2025-05-29)

Full Changelog: [v1.4.0...v1.4.1](https://github.com/knocklabs/knock-node/compare/v1.4.0...v1.4.1)

### Bug Fixes

* compat with more runtimes ([6a152ad](https://github.com/knocklabs/knock-node/commit/6a152added13cdae70de76cafc088267d07b40b4))

## 1.4.0 (2025-05-28)

Full Changelog: [v1.3.0...v1.4.0](https://github.com/knocklabs/knock-node/compare/v1.3.0...v1.4.0)

### Features

* **api:** api update ([7761590](https://github.com/knocklabs/knock-node/commit/77615902c630f51fbd7ce37fa05ed19f168b24b2))
* **api:** api update ([2f9bc06](https://github.com/knocklabs/knock-node/commit/2f9bc06683ff51f56c39412b3bc80919a948ef20))


### Chores

* **docs:** grammar improvements ([56eb6f8](https://github.com/knocklabs/knock-node/commit/56eb6f8176eb356762bcf5587f09f8532d522916))
* improve publish-npm script --latest tag logic ([c5604a8](https://github.com/knocklabs/knock-node/commit/c5604a89bd05fd6d417405390c0ed6068fb1524f))

## 1.3.0 (2025-05-20)

Full Changelog: [v1.2.0...v1.3.0](https://github.com/knocklabs/knock-node/compare/v1.2.0...v1.3.0)

### Features

* **api:** api update ([4e9dc75](https://github.com/knocklabs/knock-node/commit/4e9dc752e7eb25150fe817fca80936f8cb7df4f9))

## 1.2.0 (2025-05-15)

Full Changelog: [v1.1.0...v1.2.0](https://github.com/knocklabs/knock-node/compare/v1.1.0...v1.2.0)

### Features

* **api:** api update ([6df1491](https://github.com/knocklabs/knock-node/commit/6df1491cf9105dc63fe74f5cb8b15f69e27c19c5))
* **api:** removes duplicate activities section ([1302808](https://github.com/knocklabs/knock-node/commit/130280874e2f34d80957861e69d085e3beb27976))


### Chores

* **package:** remove engines ([6fa64d3](https://github.com/knocklabs/knock-node/commit/6fa64d3fb23cea2855d227c742032ed5dcaf3efd))

## 1.1.0 (2025-05-10)

Full Changelog: [v1.0.0...v1.1.0](https://github.com/knocklabs/knock-node/compare/v1.0.0...v1.1.0)

### Features

* **api:** api update ([df8e460](https://github.com/knocklabs/knock-node/commit/df8e460995bf852f40e333ceb993be46d32673c2))
* **client:** add withOptions helper ([e272a58](https://github.com/knocklabs/knock-node/commit/e272a58d3257d647395279e6e034898c9276d2af))


### Bug Fixes

* **client:** always overwrite when merging headers ([a2bfbc1](https://github.com/knocklabs/knock-node/commit/a2bfbc12e8e9910ab37c2bd34655d72cf27deae9))


### Chores

* **client:** drop support for EOL node versions ([3ed1d02](https://github.com/knocklabs/knock-node/commit/3ed1d02a87a993aa7af03491cea108981da11a71))


### Documentation

* add examples to tsdocs ([dd95831](https://github.com/knocklabs/knock-node/commit/dd95831208d5c08d01ac19a2500e7ae2fa216105))

## 1.0.0 (2025-05-01)

Full Changelog: [v0.6.19...v1.0.0](https://github.com/knocklabs/knock-node/compare/v0.6.19...v1.0.0)

### Features

* **api:** change bearer to apiKey ([b245f2c](https://github.com/knocklabs/knock-node/commit/b245f2cd9b59af73bc983884dcbfafe53eefbe68))
* **api:** manual updates ([79da2ff](https://github.com/knocklabs/knock-node/commit/79da2ffb193a6baec9002f74ff065ee54ae09a4c))
* **api:** manual updates ([81d0a1f](https://github.com/knocklabs/knock-node/commit/81d0a1f338c8a0f07f759b5cc7ea62f9072147ca))
* **api:** manual updates ([4ace741](https://github.com/knocklabs/knock-node/commit/4ace741974e8b5293778fc89b2ae819570ca0794))
* **kno-8545:** add token signer helper ([#90](https://github.com/knocklabs/knock-node/issues/90)) ([b834c94](https://github.com/knocklabs/knock-node/commit/b834c9446e93190cd6d5928ba676079ac47197fb))
* update java publishing ([80416c8](https://github.com/knocklabs/knock-node/commit/80416c802b7c48c7c618530956df08876457e153))


### Chores

* fix version numbers ([cd7ff55](https://github.com/knocklabs/knock-node/commit/cd7ff55a54a961b63913974974a5c12580986e83))
* **internal:** codegen related update ([d832dad](https://github.com/knocklabs/knock-node/commit/d832dadc7c9e278161eafa5f368eca81073d2049))
* sync repo ([136fc77](https://github.com/knocklabs/knock-node/commit/136fc778751681736957e34c29aa5a1e40b323e8))
* update release-please manifest ([b144e09](https://github.com/knocklabs/knock-node/commit/b144e09604b6c8e0d9015352a4563ee415678dd8))
* update SDK settings ([787f6f5](https://github.com/knocklabs/knock-node/commit/787f6f521b05ccb3bba4da4486f9d1c9c3892187))
* update SDK settings ([91594ca](https://github.com/knocklabs/knock-node/commit/91594ca4f6d70d577939eb91f56967a54d62005e))
* update SDK settings ([93bae45](https://github.com/knocklabs/knock-node/commit/93bae450e2de6f00363b79c2d9530bae60a2612e))


### Documentation

* **readme:** fix typo ([3f366b1](https://github.com/knocklabs/knock-node/commit/3f366b116219131179377a6db9ce63b2cfc144da))
