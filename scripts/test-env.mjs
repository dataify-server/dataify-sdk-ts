const tokenEnvironmentNames = ["DATAIFY_API_TOKEN", "DATAIFY_TOKEN", "DATAIFY_API_KEY"];

export async function withNoTokenEnvironment(action) {
  const originalValues = new Map(tokenEnvironmentNames.map((name) => [name, process.env[name]]));
  try {
    for (const name of tokenEnvironmentNames) {
      delete process.env[name];
    }
    await action();
  } finally {
    for (const [name, value] of originalValues) {
      if (value === undefined) {
        delete process.env[name];
      } else {
        process.env[name] = value;
      }
    }
  }
}
