import { defineMessage, defineMessages } from 'react-intl';

export const processDetectionFlagModalTitle = defineMessage({
  defaultMessage: 'Process Detection Flags Settings',
  id: 'QTNKlwTFLz3IyVaT',
});

export const hostProcessDetectionFlagsLabels = defineMessages({
  ignoreUniqueIdentifiersLabel: {
    defaultMessage: 'Ignore versions, builds, dates, and GUIDs in process directory names',
    id: 'BUrKHwYv2MEGP4ra',
  },
  useCatalinaBaseLabel: {
    defaultMessage: 'Use CATALINA_BASE to identify Tomcat cluster nodes',
    id: 'dTjuwg3VwAwZnevk',
  },
  useDockerContainerNameLabel: {
    defaultMessage: 'Use Docker container name to distinguish multiple containers',
    id: 'KTSrw+CiM6BN9o0m',
  },
  autoDetectCassandraClustersLabel: {
    defaultMessage: 'Automatically detect Cassandra clusters',
    id: '1DO/N3FkTX3o8BFQ',
  },
  addNodeJsScriptNameLabel: {
    defaultMessage:
      'Use Node.js script name to distinguish processes started from same directory in addition to application id.',
    id: '8wauP8qOUP/U/3fg',
  },
  autoDetectTibcoEnginesLabel: {
    defaultMessage: 'Automatically detect TIBCO BusinessWorks engines',
    id: 'lnFE9crt7qu0sb9f',
  },
  identifyJbossServerBySystemPropertyLabel: {
    defaultMessage: 'Identify and name JBoss servers based on system property jboss.server.name',
    id: 'mrrvp+i/dPyGEBXE',
  },
  autoDetectWebMethodsIntegrationServerLabel: {
    defaultMessage: 'Automatically detect webMethods Integration Server',
    id: 'GePS2oDb1i+a81wX',
  },
  autoDetectSpringBootLabel: {
    defaultMessage: 'Automatically detect Spring Boot applications',
    id: 'Tce6QCLabPLLcoYp',
  },
  autoDetectTibcoContainerEditionEnginesLabel: {
    defaultMessage: 'Automatically detect TIBCO BusinessWorks Container Edition engines',
    id: '9nvrpsQpsG5C/oiK',
  },
  splitOracleDatabasePGLabel: {
    defaultMessage: 'Group Oracle database processes by SID',
    id: 'JvxoJbUKSu49LHiL',
  },
  splitOracleListenerPGLabel: {
    defaultMessage: 'Group Oracle listener processes by name',
    id: 'gMQ82H8fpxk44PF8',
  },
  autoDetectWebSphereLibertyApplicationLabel: {
    defaultMessage: 'Automatically detect WebSphere Liberty application',
    id: '1WrjrRNbkjaALgU/',
  },
  shortLivedProcessesMonitoringLabel: {
    defaultMessage: 'Monitor short lived processes',
    id: 'os8IibOgtH5kosxI',
  },
  groupIBMMQbyInstanceNameLabel: {
    defaultMessage: 'Group IBM MQ processes by queue manager name',
    id: '00UK8q8CTAz94I1e',
  },
  securitySoftwareDetectionEnabledLabel: {
    defaultMessage: 'Automatically detect security software',
    id: 'ep34h9DokQcEWWXi',
  },
});
