import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1768644663287 implements MigrationInterface {
    name = 'Init1768644663287'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`unit_groups\` (\`id\` int NOT NULL AUTO_INCREMENT, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`name\` varchar(255) NOT NULL, UNIQUE INDEX \`IDX_e5295361029602e86019e6807f\` (\`name\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`units\` (\`id\` int NOT NULL AUTO_INCREMENT, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`name\` varchar(255) NOT NULL, \`factor\` double(14,10) NOT NULL, \`offset\` double(14,10) NOT NULL, \`unit_group_id\` int UNSIGNED NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`metrics\` (\`id\` int NOT NULL AUTO_INCREMENT, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`username\` varchar(255) NOT NULL, \`value\` double(14,10) NOT NULL, \`date\` date NOT NULL, \`origin_value\` double(14,10) NOT NULL, \`unit_id\` int UNSIGNED NOT NULL, \`unit_group_id\` int UNSIGNED NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`units\` ADD CONSTRAINT \`FK_29d14247b098fb30439fe19c100\` FOREIGN KEY (\`unit_group_id\`) REFERENCES \`unit_groups\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE \`metrics\` ADD CONSTRAINT \`FK_05e217104766292e3537756368a\` FOREIGN KEY (\`unit_group_id\`) REFERENCES \`unit_groups\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE \`metrics\` ADD CONSTRAINT \`FK_14caf56170cab0a1a4acd432e64\` FOREIGN KEY (\`unit_id\`) REFERENCES \`units\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`metrics\` DROP FOREIGN KEY \`FK_14caf56170cab0a1a4acd432e64\``);
        await queryRunner.query(`ALTER TABLE \`metrics\` DROP FOREIGN KEY \`FK_05e217104766292e3537756368a\``);
        await queryRunner.query(`ALTER TABLE \`units\` DROP FOREIGN KEY \`FK_29d14247b098fb30439fe19c100\``);
        await queryRunner.query(`DROP TABLE \`metrics\``);
        await queryRunner.query(`DROP TABLE \`units\``);
        await queryRunner.query(`DROP INDEX \`IDX_e5295361029602e86019e6807f\` ON \`unit_groups\``);
        await queryRunner.query(`DROP TABLE \`unit_groups\``);
    }

}
