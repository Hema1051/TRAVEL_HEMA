sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project1/test/integration/pages/ZC_TRAVEL_HEMAList",
	"project1/test/integration/pages/ZC_TRAVEL_HEMAObjectPage",
	"project1/test/integration/pages/ZC_BOOKING_HEMAObjectPage"
], function (JourneyRunner, ZC_TRAVEL_HEMAList, ZC_TRAVEL_HEMAObjectPage, ZC_BOOKING_HEMAObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project1') + '/test/flp.html#app-preview',
        pages: {
			onTheZC_TRAVEL_HEMAList: ZC_TRAVEL_HEMAList,
			onTheZC_TRAVEL_HEMAObjectPage: ZC_TRAVEL_HEMAObjectPage,
			onTheZC_BOOKING_HEMAObjectPage: ZC_BOOKING_HEMAObjectPage
        },
        async: true
    });

    return runner;
});

