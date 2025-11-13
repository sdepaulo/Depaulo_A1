module.exports = function(eleventyConfig) {
    eleventyConfig.addPassthroughCopy("style.css");
    eleventyConfig.addPassthroughCopy("guy.jpg");
    eleventyConfig.addWatchTarget("./src/scss/");
};