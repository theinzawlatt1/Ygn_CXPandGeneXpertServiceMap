var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Digital_1 = new ol.format.GeoJSON();
var features_Digital_1 = format_Digital_1.readFeatures(json_Digital_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Digital_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Digital_1.addFeatures(features_Digital_1);
var lyr_Digital_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Digital_1, 
                style: style_Digital_1,
                popuplayertitle: 'Digital',
                interactive: true,
                title: '<img src="styles/legend/Digital_1.png" /> Digital'
            });
var format_Analog_2 = new ol.format.GeoJSON();
var features_Analog_2 = format_Analog_2.readFeatures(json_Analog_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Analog_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Analog_2.addFeatures(features_Analog_2);
var lyr_Analog_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Analog_2, 
                style: style_Analog_2,
                popuplayertitle: 'Analog',
                interactive: true,
                title: '<img src="styles/legend/Analog_2.png" /> Analog'
            });
var format_GeneXpertOnsiteNTP_3 = new ol.format.GeoJSON();
var features_GeneXpertOnsiteNTP_3 = format_GeneXpertOnsiteNTP_3.readFeatures(json_GeneXpertOnsiteNTP_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GeneXpertOnsiteNTP_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GeneXpertOnsiteNTP_3.addFeatures(features_GeneXpertOnsiteNTP_3);
var lyr_GeneXpertOnsiteNTP_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GeneXpertOnsiteNTP_3, 
                style: style_GeneXpertOnsiteNTP_3,
                popuplayertitle: 'GeneXpert On-site (NTP)',
                interactive: true,
                title: '<img src="styles/legend/GeneXpertOnsiteNTP_3.png" /> GeneXpert On-site (NTP)'
            });
var format_GeneXpertreferredtoThingugyun_4 = new ol.format.GeoJSON();
var features_GeneXpertreferredtoThingugyun_4 = format_GeneXpertreferredtoThingugyun_4.readFeatures(json_GeneXpertreferredtoThingugyun_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GeneXpertreferredtoThingugyun_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GeneXpertreferredtoThingugyun_4.addFeatures(features_GeneXpertreferredtoThingugyun_4);
var lyr_GeneXpertreferredtoThingugyun_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GeneXpertreferredtoThingugyun_4, 
                style: style_GeneXpertreferredtoThingugyun_4,
                popuplayertitle: 'GeneXpert referred to Thingugyun',
                interactive: true,
                title: '<img src="styles/legend/GeneXpertreferredtoThingugyun_4.png" /> GeneXpert referred to Thingugyun'
            });
var format_GeneXpertreferredtoThanlyin_5 = new ol.format.GeoJSON();
var features_GeneXpertreferredtoThanlyin_5 = format_GeneXpertreferredtoThanlyin_5.readFeatures(json_GeneXpertreferredtoThanlyin_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GeneXpertreferredtoThanlyin_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GeneXpertreferredtoThanlyin_5.addFeatures(features_GeneXpertreferredtoThanlyin_5);
var lyr_GeneXpertreferredtoThanlyin_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GeneXpertreferredtoThanlyin_5, 
                style: style_GeneXpertreferredtoThanlyin_5,
                popuplayertitle: 'GeneXpert referred to Thanlyin',
                interactive: true,
                title: '<img src="styles/legend/GeneXpertreferredtoThanlyin_5.png" /> GeneXpert referred to Thanlyin'
            });
var format_GeneXpertreferredtoTamwe_6 = new ol.format.GeoJSON();
var features_GeneXpertreferredtoTamwe_6 = format_GeneXpertreferredtoTamwe_6.readFeatures(json_GeneXpertreferredtoTamwe_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GeneXpertreferredtoTamwe_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GeneXpertreferredtoTamwe_6.addFeatures(features_GeneXpertreferredtoTamwe_6);
var lyr_GeneXpertreferredtoTamwe_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GeneXpertreferredtoTamwe_6, 
                style: style_GeneXpertreferredtoTamwe_6,
                popuplayertitle: 'GeneXpert referred to Tamwe',
                interactive: true,
                title: '<img src="styles/legend/GeneXpertreferredtoTamwe_6.png" /> GeneXpert referred to Tamwe'
            });
var format_GeneXpertreferredtoNorthOkkalapa_7 = new ol.format.GeoJSON();
var features_GeneXpertreferredtoNorthOkkalapa_7 = format_GeneXpertreferredtoNorthOkkalapa_7.readFeatures(json_GeneXpertreferredtoNorthOkkalapa_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GeneXpertreferredtoNorthOkkalapa_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GeneXpertreferredtoNorthOkkalapa_7.addFeatures(features_GeneXpertreferredtoNorthOkkalapa_7);
var lyr_GeneXpertreferredtoNorthOkkalapa_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GeneXpertreferredtoNorthOkkalapa_7, 
                style: style_GeneXpertreferredtoNorthOkkalapa_7,
                popuplayertitle: 'GeneXpert referred to North Okkalapa',
                interactive: true,
                title: '<img src="styles/legend/GeneXpertreferredtoNorthOkkalapa_7.png" /> GeneXpert referred to North Okkalapa'
            });
var format_GeneXpertreferredtoLatha_8 = new ol.format.GeoJSON();
var features_GeneXpertreferredtoLatha_8 = format_GeneXpertreferredtoLatha_8.readFeatures(json_GeneXpertreferredtoLatha_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GeneXpertreferredtoLatha_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GeneXpertreferredtoLatha_8.addFeatures(features_GeneXpertreferredtoLatha_8);
var lyr_GeneXpertreferredtoLatha_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GeneXpertreferredtoLatha_8, 
                style: style_GeneXpertreferredtoLatha_8,
                popuplayertitle: 'GeneXpert referred to Latha',
                interactive: true,
                title: '<img src="styles/legend/GeneXpertreferredtoLatha_8.png" /> GeneXpert referred to Latha'
            });
var format_GeneXpertreferredtoInsein_9 = new ol.format.GeoJSON();
var features_GeneXpertreferredtoInsein_9 = format_GeneXpertreferredtoInsein_9.readFeatures(json_GeneXpertreferredtoInsein_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GeneXpertreferredtoInsein_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GeneXpertreferredtoInsein_9.addFeatures(features_GeneXpertreferredtoInsein_9);
var lyr_GeneXpertreferredtoInsein_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GeneXpertreferredtoInsein_9, 
                style: style_GeneXpertreferredtoInsein_9,
                popuplayertitle: 'GeneXpert referred to Insein',
                interactive: true,
                title: '<img src="styles/legend/GeneXpertreferredtoInsein_9.png" /> GeneXpert referred to Insein'
            });
var format_GeneXpertreferredtoHlaing_10 = new ol.format.GeoJSON();
var features_GeneXpertreferredtoHlaing_10 = format_GeneXpertreferredtoHlaing_10.readFeatures(json_GeneXpertreferredtoHlaing_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GeneXpertreferredtoHlaing_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GeneXpertreferredtoHlaing_10.addFeatures(features_GeneXpertreferredtoHlaing_10);
var lyr_GeneXpertreferredtoHlaing_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GeneXpertreferredtoHlaing_10, 
                style: style_GeneXpertreferredtoHlaing_10,
                popuplayertitle: 'GeneXpert referred to Hlaing',
                interactive: true,
                title: '<img src="styles/legend/GeneXpertreferredtoHlaing_10.png" /> GeneXpert referred to Hlaing'
            });
var format_GeneXpertreferredtoDagonMyothitSouth_11 = new ol.format.GeoJSON();
var features_GeneXpertreferredtoDagonMyothitSouth_11 = format_GeneXpertreferredtoDagonMyothitSouth_11.readFeatures(json_GeneXpertreferredtoDagonMyothitSouth_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GeneXpertreferredtoDagonMyothitSouth_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GeneXpertreferredtoDagonMyothitSouth_11.addFeatures(features_GeneXpertreferredtoDagonMyothitSouth_11);
var lyr_GeneXpertreferredtoDagonMyothitSouth_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GeneXpertreferredtoDagonMyothitSouth_11, 
                style: style_GeneXpertreferredtoDagonMyothitSouth_11,
                popuplayertitle: 'GeneXpert referred to Dagon Myothit (South)',
                interactive: true,
                title: '<img src="styles/legend/GeneXpertreferredtoDagonMyothitSouth_11.png" /> GeneXpert referred to Dagon Myothit (South)'
            });
var format_ReferralOutsourced_12 = new ol.format.GeoJSON();
var features_ReferralOutsourced_12 = format_ReferralOutsourced_12.readFeatures(json_ReferralOutsourced_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ReferralOutsourced_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ReferralOutsourced_12.addFeatures(features_ReferralOutsourced_12);
var lyr_ReferralOutsourced_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ReferralOutsourced_12, 
                style: style_ReferralOutsourced_12,
                popuplayertitle: 'Referral (Outsourced)',
                interactive: true,
                title: '<img src="styles/legend/ReferralOutsourced_12.png" /> Referral (Outsourced)'
            });
var format_OnsitePublicHospital_13 = new ol.format.GeoJSON();
var features_OnsitePublicHospital_13 = format_OnsitePublicHospital_13.readFeatures(json_OnsitePublicHospital_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_OnsitePublicHospital_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_OnsitePublicHospital_13.addFeatures(features_OnsitePublicHospital_13);
var lyr_OnsitePublicHospital_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_OnsitePublicHospital_13, 
                style: style_OnsitePublicHospital_13,
                popuplayertitle: 'On-site (Public Hospital)',
                interactive: true,
                title: '<img src="styles/legend/OnsitePublicHospital_13.png" /> On-site (Public Hospital)'
            });
var format_OnsitePartner_14 = new ol.format.GeoJSON();
var features_OnsitePartner_14 = format_OnsitePartner_14.readFeatures(json_OnsitePartner_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_OnsitePartner_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_OnsitePartner_14.addFeatures(features_OnsitePartner_14);
var lyr_OnsitePartner_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_OnsitePartner_14, 
                style: style_OnsitePartner_14,
                popuplayertitle: 'On-site (Partner)',
                interactive: true,
                title: '<img src="styles/legend/OnsitePartner_14.png" /> On-site (Partner)'
            });
var format_OnsiteNTP_15 = new ol.format.GeoJSON();
var features_OnsiteNTP_15 = format_OnsiteNTP_15.readFeatures(json_OnsiteNTP_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_OnsiteNTP_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_OnsiteNTP_15.addFeatures(features_OnsiteNTP_15);
var lyr_OnsiteNTP_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_OnsiteNTP_15, 
                style: style_OnsiteNTP_15,
                popuplayertitle: 'On-site (NTP)',
                interactive: true,
                title: '<img src="styles/legend/OnsiteNTP_15.png" /> On-site (NTP)'
            });
var format_CXRreferredtoLathaDxCenter_16 = new ol.format.GeoJSON();
var features_CXRreferredtoLathaDxCenter_16 = format_CXRreferredtoLathaDxCenter_16.readFeatures(json_CXRreferredtoLathaDxCenter_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CXRreferredtoLathaDxCenter_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CXRreferredtoLathaDxCenter_16.addFeatures(features_CXRreferredtoLathaDxCenter_16);
var lyr_CXRreferredtoLathaDxCenter_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CXRreferredtoLathaDxCenter_16, 
                style: style_CXRreferredtoLathaDxCenter_16,
                popuplayertitle: 'CXR referred to Latha (Dx Center)',
                interactive: true,
                title: '<img src="styles/legend/CXRreferredtoLathaDxCenter_16.png" /> CXR referred to Latha (Dx Center)'
            });
var format_CXRreferredtoInseinUTI_17 = new ol.format.GeoJSON();
var features_CXRreferredtoInseinUTI_17 = format_CXRreferredtoInseinUTI_17.readFeatures(json_CXRreferredtoInseinUTI_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CXRreferredtoInseinUTI_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CXRreferredtoInseinUTI_17.addFeatures(features_CXRreferredtoInseinUTI_17);
var lyr_CXRreferredtoInseinUTI_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CXRreferredtoInseinUTI_17, 
                style: style_CXRreferredtoInseinUTI_17,
                popuplayertitle: 'CXR referred to Insein (UTI)',
                interactive: true,
                title: '<img src="styles/legend/CXRreferredtoInseinUTI_17.png" /> CXR referred to Insein (UTI)'
            });
var group_SiteofCXRService = new ol.layer.Group({
                                layers: [lyr_ReferralOutsourced_12,lyr_OnsitePublicHospital_13,lyr_OnsitePartner_14,lyr_OnsiteNTP_15,lyr_CXRreferredtoLathaDxCenter_16,lyr_CXRreferredtoInseinUTI_17,],
                                fold: 'open',
                                title: 'Site of CXR Service'});
var group_SiteofGeneXpertService = new ol.layer.Group({
                                layers: [lyr_GeneXpertOnsiteNTP_3,lyr_GeneXpertreferredtoThingugyun_4,lyr_GeneXpertreferredtoThanlyin_5,lyr_GeneXpertreferredtoTamwe_6,lyr_GeneXpertreferredtoNorthOkkalapa_7,lyr_GeneXpertreferredtoLatha_8,lyr_GeneXpertreferredtoInsein_9,lyr_GeneXpertreferredtoHlaing_10,lyr_GeneXpertreferredtoDagonMyothitSouth_11,],
                                fold: 'open',
                                title: 'Site of GeneXpert Service'});
var group_TypeofCXRMachine = new ol.layer.Group({
                                layers: [lyr_Digital_1,lyr_Analog_2,],
                                fold: 'open',
                                title: 'Type of CXR Machine'});

lyr_OpenStreetMap_0.setVisible(true);lyr_Digital_1.setVisible(true);lyr_Analog_2.setVisible(true);lyr_GeneXpertOnsiteNTP_3.setVisible(true);lyr_GeneXpertreferredtoThingugyun_4.setVisible(true);lyr_GeneXpertreferredtoThanlyin_5.setVisible(true);lyr_GeneXpertreferredtoTamwe_6.setVisible(true);lyr_GeneXpertreferredtoNorthOkkalapa_7.setVisible(true);lyr_GeneXpertreferredtoLatha_8.setVisible(true);lyr_GeneXpertreferredtoInsein_9.setVisible(true);lyr_GeneXpertreferredtoHlaing_10.setVisible(true);lyr_GeneXpertreferredtoDagonMyothitSouth_11.setVisible(true);lyr_ReferralOutsourced_12.setVisible(true);lyr_OnsitePublicHospital_13.setVisible(true);lyr_OnsitePartner_14.setVisible(true);lyr_OnsiteNTP_15.setVisible(true);lyr_CXRreferredtoLathaDxCenter_16.setVisible(true);lyr_CXRreferredtoInseinUTI_17.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,group_TypeofCXRMachine,group_SiteofGeneXpertService,group_SiteofCXRService];
lyr_Digital_1.set('fieldAliases', {'TS': 'TS', 'Type of Ch': 'Type of Ch', });
lyr_Analog_2.set('fieldAliases', {'TS': 'TS', 'Type of Ch': 'Type of Ch', });
lyr_GeneXpertOnsiteNTP_3.set('fieldAliases', {'ST': 'ST', 'DT': 'DT', 'TS': 'TS', 'Name of To': 'Name of To', });
lyr_GeneXpertreferredtoThingugyun_4.set('fieldAliases', {'ST': 'ST', 'DT': 'DT', 'TS': 'TS', 'Name of To': 'Name of To', });
lyr_GeneXpertreferredtoThanlyin_5.set('fieldAliases', {'ST': 'ST', 'DT': 'DT', 'TS': 'TS', 'Name of To': 'Name of To', });
lyr_GeneXpertreferredtoTamwe_6.set('fieldAliases', {'ST': 'ST', 'DT': 'DT', 'TS': 'TS', 'Name of To': 'Name of To', });
lyr_GeneXpertreferredtoNorthOkkalapa_7.set('fieldAliases', {'ST': 'ST', 'DT': 'DT', 'TS': 'TS', 'Name of To': 'Name of To', });
lyr_GeneXpertreferredtoLatha_8.set('fieldAliases', {'ST': 'ST', 'DT': 'DT', 'TS': 'TS', 'Name of To': 'Name of To', });
lyr_GeneXpertreferredtoInsein_9.set('fieldAliases', {'ST': 'ST', 'DT': 'DT', 'TS': 'TS', 'Name of To': 'Name of To', });
lyr_GeneXpertreferredtoHlaing_10.set('fieldAliases', {'ST': 'ST', 'DT': 'DT', 'TS': 'TS', 'Name of To': 'Name of To', });
lyr_GeneXpertreferredtoDagonMyothitSouth_11.set('fieldAliases', {'ST': 'ST', 'DT': 'DT', 'TS': 'TS', 'Name of To': 'Name of To', });
lyr_ReferralOutsourced_12.set('fieldAliases', {'ST': 'ST', 'DT': 'DT', 'TS': 'TS', 'TS_MMR': 'TS_MMR', 'Chest X-ra': 'Chest X-ra', 'Site of Ch': 'Site of Ch', 'Referred_t': 'Referred_t', 'Type of Ch': 'Type of Ch', });
lyr_OnsitePublicHospital_13.set('fieldAliases', {'ST': 'ST', 'DT': 'DT', 'TS': 'TS', 'TS_MMR': 'TS_MMR', 'Chest X-ra': 'Chest X-ra', 'Site of Ch': 'Site of Ch', 'Referred_t': 'Referred_t', 'Type of Ch': 'Type of Ch', });
lyr_OnsitePartner_14.set('fieldAliases', {'ST': 'ST', 'DT': 'DT', 'TS': 'TS', 'TS_MMR': 'TS_MMR', 'Chest X-ra': 'Chest X-ra', 'Site of Ch': 'Site of Ch', 'Referred_t': 'Referred_t', 'Type of Ch': 'Type of Ch', });
lyr_OnsiteNTP_15.set('fieldAliases', {'ST': 'ST', 'DT': 'DT', 'TS': 'TS', 'TS_MMR': 'TS_MMR', 'Chest X-ra': 'Chest X-ra', 'Site of Ch': 'Site of Ch', 'Referred_t': 'Referred_t', 'Type of Ch': 'Type of Ch', });
lyr_CXRreferredtoLathaDxCenter_16.set('fieldAliases', {'ST': 'ST', 'DT': 'DT', 'TS': 'TS', 'TS_MMR': 'TS_MMR', 'Chest X-ra': 'Chest X-ra', 'Site of Ch': 'Site of Ch', 'Referred_t': 'Referred_t', 'Type of Ch': 'Type of Ch', });
lyr_CXRreferredtoInseinUTI_17.set('fieldAliases', {'ST': 'ST', 'DT': 'DT', 'TS': 'TS', 'TS_MMR': 'TS_MMR', 'Chest X-ra': 'Chest X-ra', 'Site of Ch': 'Site of Ch', 'Referred_t': 'Referred_t', 'Type of Ch': 'Type of Ch', });
lyr_Digital_1.set('fieldImages', {'TS': 'TextEdit', 'Type of Ch': 'TextEdit', });
lyr_Analog_2.set('fieldImages', {'TS': 'TextEdit', 'Type of Ch': 'TextEdit', });
lyr_GeneXpertOnsiteNTP_3.set('fieldImages', {'ST': 'TextEdit', 'DT': 'TextEdit', 'TS': 'TextEdit', 'Name of To': 'TextEdit', });
lyr_GeneXpertreferredtoThingugyun_4.set('fieldImages', {'ST': 'TextEdit', 'DT': 'TextEdit', 'TS': 'TextEdit', 'Name of To': 'TextEdit', });
lyr_GeneXpertreferredtoThanlyin_5.set('fieldImages', {'ST': 'TextEdit', 'DT': 'TextEdit', 'TS': 'TextEdit', 'Name of To': 'TextEdit', });
lyr_GeneXpertreferredtoTamwe_6.set('fieldImages', {'ST': 'TextEdit', 'DT': 'TextEdit', 'TS': 'TextEdit', 'Name of To': 'TextEdit', });
lyr_GeneXpertreferredtoNorthOkkalapa_7.set('fieldImages', {'ST': 'TextEdit', 'DT': 'TextEdit', 'TS': 'TextEdit', 'Name of To': 'TextEdit', });
lyr_GeneXpertreferredtoLatha_8.set('fieldImages', {'ST': 'TextEdit', 'DT': 'TextEdit', 'TS': 'TextEdit', 'Name of To': 'TextEdit', });
lyr_GeneXpertreferredtoInsein_9.set('fieldImages', {'ST': 'TextEdit', 'DT': 'TextEdit', 'TS': 'TextEdit', 'Name of To': 'TextEdit', });
lyr_GeneXpertreferredtoHlaing_10.set('fieldImages', {'ST': 'TextEdit', 'DT': 'TextEdit', 'TS': 'TextEdit', 'Name of To': 'TextEdit', });
lyr_GeneXpertreferredtoDagonMyothitSouth_11.set('fieldImages', {'ST': 'TextEdit', 'DT': 'TextEdit', 'TS': 'TextEdit', 'Name of To': 'TextEdit', });
lyr_ReferralOutsourced_12.set('fieldImages', {'ST': 'TextEdit', 'DT': 'TextEdit', 'TS': 'TextEdit', 'TS_MMR': 'TextEdit', 'Chest X-ra': 'TextEdit', 'Site of Ch': 'TextEdit', 'Referred_t': 'TextEdit', 'Type of Ch': 'TextEdit', });
lyr_OnsitePublicHospital_13.set('fieldImages', {'ST': 'TextEdit', 'DT': 'TextEdit', 'TS': 'TextEdit', 'TS_MMR': 'TextEdit', 'Chest X-ra': 'TextEdit', 'Site of Ch': 'TextEdit', 'Referred_t': 'TextEdit', 'Type of Ch': 'TextEdit', });
lyr_OnsitePartner_14.set('fieldImages', {'ST': 'TextEdit', 'DT': 'TextEdit', 'TS': 'TextEdit', 'TS_MMR': 'TextEdit', 'Chest X-ra': 'TextEdit', 'Site of Ch': 'TextEdit', 'Referred_t': 'TextEdit', 'Type of Ch': 'TextEdit', });
lyr_OnsiteNTP_15.set('fieldImages', {'ST': 'TextEdit', 'DT': 'TextEdit', 'TS': 'TextEdit', 'TS_MMR': 'TextEdit', 'Chest X-ra': 'TextEdit', 'Site of Ch': 'TextEdit', 'Referred_t': 'TextEdit', 'Type of Ch': 'TextEdit', });
lyr_CXRreferredtoLathaDxCenter_16.set('fieldImages', {'ST': 'TextEdit', 'DT': 'TextEdit', 'TS': 'TextEdit', 'TS_MMR': 'TextEdit', 'Chest X-ra': 'TextEdit', 'Site of Ch': 'TextEdit', 'Referred_t': 'TextEdit', 'Type of Ch': 'TextEdit', });
lyr_CXRreferredtoInseinUTI_17.set('fieldImages', {'ST': 'TextEdit', 'DT': 'TextEdit', 'TS': 'TextEdit', 'TS_MMR': 'TextEdit', 'Chest X-ra': 'TextEdit', 'Site of Ch': 'TextEdit', 'Referred_t': 'TextEdit', 'Type of Ch': 'TextEdit', });
lyr_Digital_1.set('fieldLabels', {'TS': 'no label', 'Type of Ch': 'no label', });
lyr_Analog_2.set('fieldLabels', {'TS': 'no label', 'Type of Ch': 'no label', });
lyr_GeneXpertOnsiteNTP_3.set('fieldLabels', {'ST': 'no label', 'DT': 'no label', 'TS': 'no label', 'Name of To': 'no label', });
lyr_GeneXpertreferredtoThingugyun_4.set('fieldLabels', {'ST': 'no label', 'DT': 'no label', 'TS': 'no label', 'Name of To': 'no label', });
lyr_GeneXpertreferredtoThanlyin_5.set('fieldLabels', {'ST': 'no label', 'DT': 'no label', 'TS': 'no label', 'Name of To': 'no label', });
lyr_GeneXpertreferredtoTamwe_6.set('fieldLabels', {'ST': 'no label', 'DT': 'no label', 'TS': 'no label', 'Name of To': 'no label', });
lyr_GeneXpertreferredtoNorthOkkalapa_7.set('fieldLabels', {'ST': 'no label', 'DT': 'no label', 'TS': 'no label', 'Name of To': 'no label', });
lyr_GeneXpertreferredtoLatha_8.set('fieldLabels', {'ST': 'no label', 'DT': 'no label', 'TS': 'no label', 'Name of To': 'no label', });
lyr_GeneXpertreferredtoInsein_9.set('fieldLabels', {'ST': 'no label', 'DT': 'no label', 'TS': 'no label', 'Name of To': 'no label', });
lyr_GeneXpertreferredtoHlaing_10.set('fieldLabels', {'ST': 'no label', 'DT': 'no label', 'TS': 'no label', 'Name of To': 'no label', });
lyr_GeneXpertreferredtoDagonMyothitSouth_11.set('fieldLabels', {'ST': 'no label', 'DT': 'no label', 'TS': 'no label', 'Name of To': 'no label', });
lyr_ReferralOutsourced_12.set('fieldLabels', {'ST': 'no label', 'DT': 'no label', 'TS': 'no label', 'TS_MMR': 'no label', 'Chest X-ra': 'no label', 'Site of Ch': 'no label', 'Referred_t': 'no label', 'Type of Ch': 'no label', });
lyr_OnsitePublicHospital_13.set('fieldLabels', {'ST': 'no label', 'DT': 'no label', 'TS': 'no label', 'TS_MMR': 'no label', 'Chest X-ra': 'no label', 'Site of Ch': 'no label', 'Referred_t': 'no label', 'Type of Ch': 'no label', });
lyr_OnsitePartner_14.set('fieldLabels', {'ST': 'no label', 'DT': 'no label', 'TS': 'no label', 'TS_MMR': 'no label', 'Chest X-ra': 'no label', 'Site of Ch': 'no label', 'Referred_t': 'no label', 'Type of Ch': 'no label', });
lyr_OnsiteNTP_15.set('fieldLabels', {'ST': 'no label', 'DT': 'no label', 'TS': 'no label', 'TS_MMR': 'no label', 'Chest X-ra': 'no label', 'Site of Ch': 'no label', 'Referred_t': 'no label', 'Type of Ch': 'no label', });
lyr_CXRreferredtoLathaDxCenter_16.set('fieldLabels', {'ST': 'no label', 'DT': 'no label', 'TS': 'no label', 'TS_MMR': 'no label', 'Chest X-ra': 'no label', 'Site of Ch': 'no label', 'Referred_t': 'no label', 'Type of Ch': 'no label', });
lyr_CXRreferredtoInseinUTI_17.set('fieldLabels', {'ST': 'no label', 'DT': 'no label', 'TS': 'no label', 'TS_MMR': 'no label', 'Chest X-ra': 'no label', 'Site of Ch': 'no label', 'Referred_t': 'no label', 'Type of Ch': 'no label', });
lyr_CXRreferredtoInseinUTI_17.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});