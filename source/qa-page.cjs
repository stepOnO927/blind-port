// Keep CSS viewport size and real WebGL on CPU runners. Limit only the
// backing pixel count so SwiftShader can present frames during pointer input.
module.exports = async function qaPage(browser, viewport, timeout = 30000) {
  const software = process.env.BP_QA_SOFTWARE === '1'
  const page = await browser.newPage({ viewport, deviceScaleFactor: software ? 0.35 : 1 })
  page.setDefaultTimeout(software ? 90000 : timeout)
  return page
}
