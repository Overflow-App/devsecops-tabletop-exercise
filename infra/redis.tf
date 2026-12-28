resource "aws_elasticache_replication_group" "main" {
  replication_group_id = "donor-redis"
  description          = "Saved pages, donor logins and job queues"
  engine               = "redis"
  engine_version       = "7.1"
  node_type            = "cache.t4g.medium"
  num_cache_clusters   = 2
  parameter_group_name = aws_elasticache_parameter_group.main.name
  subnet_group_name    = var.subnet_group_name
  security_group_ids   = [aws_security_group.redis.id]
  apply_immediately    = true

  automatic_failover_enabled = true
  multi_az_enabled           = true
  at_rest_encryption_enabled = true
  transit_encryption_enabled = true
}

resource "aws_elasticache_parameter_group" "main" {
  name   = "donor-redis"
  family = "redis7"

  parameter {
    name = "maxmemory-policy"
    # When full, delete the least recently used keys.
    value = "allkeys-lru"
  }
}

resource "aws_security_group" "redis" {
  name        = "donor-redis"
  description = "Redis for the donor server"
  vpc_id      = var.vpc_id
}

resource "aws_vpc_security_group_ingress_rule" "redis" {
  security_group_id            = aws_security_group.redis.id
  referenced_security_group_id = var.server_security_group_id
  from_port                    = 6379
  to_port                      = 6379
  ip_protocol                  = "tcp"
}
