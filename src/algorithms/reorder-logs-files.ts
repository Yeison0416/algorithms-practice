const defaultLogs: string[] = ['dig1 8 1 5 1', 'let1 art can', 'dig2 3 6', 'let2 own kit dig', 'let3 art zero'];

/**
 * given an array of logs.
 * Each log is a string with this format: <identifier> <content>
 *
 * There are two types of logs:
 * 1. Letter-logs: content consists of letters (e.g. "let1 art can")
 * 2. Digit-logs: content consists of digits (e.g. "dig1 8 1 5 1")
 *
 * Return:
 * 1. Reorder the logs so that all letter-logs come before digit-logs.
 * 2. Letter-logs are sorted lexicographically by content.
 *    If two letter-logs have the same content, sort them by identifier.
 * 3. Digit-logs should be kept in the same order as they appeared.
 *
 * @param logs array de strings: Logs
 * @return Logs ordered
 */

export function reorderLogFiles(logs: string[] = defaultLogs): string[] {
    const letterLogs: string[] = [];
    const digitLogs: string[] = [];
    const letterIdentifier = 'let';

    for (const log of logs) {
        const firstSpaceIndex = log.indexOf(' ');
        const identifier = log.substring(0, firstSpaceIndex);

        if (identifier.includes(letterIdentifier)) {
            letterLogs.push(log);
        } else {
            digitLogs.push(log);
        }
    }

    letterLogs.sort((a, b) => {
        const [idA, contentA] = [a.split(' ')[0], a.substring(a.indexOf(' ') + 1)];
        const [idB, contentB] = [b.split(' ')[0], b.substring(b.indexOf(' ') + 1)];

        const contentCompare = contentA.localeCompare(contentB);
        if (contentCompare !== 0) return contentCompare;
        return idA.localeCompare(idB);
    });

    return [...letterLogs, ...digitLogs];
}
