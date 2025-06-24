import { logger, consoleTransport } from 'react-native-logs';

const InteractionManager = require('react-native').InteractionManager;

const levels = {
  trace: 0,
  info: 1,
  silly: 2,
  error: 3,
  mad: 4,
  debug: 5,
};
const consoleTransports: any = (props: any) => {
  if (typeof props === 'object') {
    setTimeout(() => {
      console.log(props.rawMsg[0]);
    }, 0);
  } else {
    consoleTransport(props);
  }
  return true;
};

const log = logger.createLogger({
  transport: [consoleTransports],
  async: true,
  asyncFunc: InteractionManager.runAfterInteractions,
  levels,
});

export default log;
