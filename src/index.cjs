'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	getLinkedinCompany: { path: "/rest/linkedin_company", method: "POST" },
	getLinkedinJob: { path: "/rest/linkedin_job", method: "POST" },
};

/** 링크드인 회사 조회 */
function getLinkedinCompany(input, options) {
	return request(OPS.getLinkedinCompany, input, options);
}

/** 링크드인 채용공고 조회 */
function getLinkedinJob(input, options) {
	return request(OPS.getLinkedinJob, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		getLinkedinCompany: bind(getLinkedinCompany),
		getLinkedinJob: bind(getLinkedinJob),
	};
}

module.exports = getLinkedinCompany;
module.exports.default = getLinkedinCompany;
Object.assign(module.exports, { getLinkedinCompany, getLinkedinJob, createClient, ApickError });
