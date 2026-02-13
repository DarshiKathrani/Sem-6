import * as mysql from 'mysql2/promise';
export declare class DatabaseService {
    pool: mysql.Pool;
    query(sql: string, values: any[]): Promise<mysql.QueryResult>;
}
